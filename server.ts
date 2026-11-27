import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data', 'enquiries');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

const ALLOWED_PROJECT_TYPES = new Set([
  'Complete garden transformation',
  'Garden design',
  'Patio and paving',
  'Driveway',
  'Fencing',
  'Outdoor kitchen',
  'Pergola or garden structure',
  'Turfing and planting',
  'Water feature',
  'Show garden visit',
  'Other',
]);

const ALLOWED_CONTACT_METHODS = new Set(['Phone', 'Email', 'Either']);

const MAX_PHOTO_BYTES = 3 * 1024 * 1024; // 3 MB decoded
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitStore.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s()+-]/g, '');
  return /^\d{9,15}$/.test(digits);
}

function isValidPostcode(postcode: string): boolean {
  // UK postcode format validation (flexible spacing)
  return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(postcode.trim());
}

function detectImageExtension(buffer: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png';
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const hostname = parsed.hostname.toLowerCase();
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      hostname === '169.254.169.254' ||
      hostname.endsWith('.local') ||
      /^10\./.test(hostname) ||
      /^192\.168\./.test(hostname) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'layis-landscaping' });
  });

  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many enquiries submitted from this connection. Please call us directly on 07855 552990 or try again shortly.',
      });
      return;
    }

    try {
      const body = req.body ?? {};
      const fullName = cleanText(body.fullName, 120);
      const email = cleanText(body.email, 160).toLowerCase();
      const phone = cleanText(body.phone, 40);
      const postcode = cleanText(body.postcode, 16).toUpperCase();
      const projectType = cleanText(body.projectType, 80);
      const gardenSize = cleanText(body.gardenSize, 80);
      const requirements = cleanText(body.requirements, 1200);
      const preferredContact = cleanText(body.preferredContact, 20) || 'Either';
      const message = cleanText(body.message, 2500);

      const fieldErrors: Record<string, string> = {};

      if (fullName.length < 2) {
        fieldErrors.fullName = 'Please enter your full name.';
      }
      if (!isValidEmail(email)) {
        fieldErrors.email = 'Please enter a valid email address.';
      }
      if (!isValidPhone(phone)) {
        fieldErrors.phone = 'Please enter a valid UK or international telephone number.';
      }
      if (!isValidPostcode(postcode)) {
        fieldErrors.postcode = 'Please enter a valid UK postcode (for example, HP23 5AA).';
      }
      if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
        fieldErrors.projectType = 'Please choose a valid project type.';
      }
      if (!ALLOWED_CONTACT_METHODS.has(preferredContact)) {
        fieldErrors.preferredContact = 'Please choose a valid preferred contact method.';
      }
      if (requirements.length < 10) {
        fieldErrors.requirements = 'Please share a brief overview of your project requirements (at least 10 characters).';
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          error: 'Please check the highlighted fields and try again.',
          fieldErrors,
        });
        return;
      }

      await fs.mkdir(UPLOADS_DIR, { recursive: true });

      const referenceId = `LL-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      let savedPhotoFile: string | null = null;

      if (body.photo && typeof body.photo === 'object' && typeof body.photo.dataUrl === 'string') {
        const match = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(body.photo.dataUrl);
        if (!match) {
          res.status(400).json({
            error: 'Attached photographs must be JPEG, PNG or WebP images.',
            fieldErrors: { photo: 'Supported formats are JPEG, PNG and WebP.' },
          });
          return;
        }

        const buffer = Buffer.from(match[2], 'base64');
        if (buffer.byteLength === 0 || buffer.byteLength > MAX_PHOTO_BYTES) {
          res.status(400).json({
            error: 'Attached photograph exceeds the 3 MB size limit.',
            fieldErrors: { photo: 'Please choose an image smaller than 3 MB.' },
          });
          return;
        }

        const detectedExt = detectImageExtension(buffer);
        if (!detectedExt) {
          res.status(400).json({
            error: 'The uploaded file could not be verified as a valid image.',
            fieldErrors: { photo: 'Please attach a genuine JPEG, PNG or WebP photograph.' },
          });
          return;
        }

        const safeFileName = `${crypto.randomUUID()}.${detectedExt}`;
        const destinationPath = path.resolve(UPLOADS_DIR, safeFileName);
        if (!destinationPath.startsWith(UPLOADS_DIR + path.sep)) {
          res.status(400).json({ error: 'Invalid attachment destination.' });
          return;
        }

        await fs.writeFile(destinationPath, buffer);
        savedPhotoFile = safeFileName;
      }

      const enquiryRecord = {
        referenceId,
        submittedAt: new Date().toISOString(),
        fullName,
        email,
        phone,
        postcode,
        projectType,
        gardenSize: gardenSize || null,
        requirements,
        preferredContact,
        message: message || null,
        hasPhoto: Boolean(savedPhotoFile),
        photoFile: savedPhotoFile,
      };

      const logPath = path.resolve(DATA_DIR, 'enquiries.jsonl');
      if (!logPath.startsWith(DATA_DIR + path.sep)) {
        throw new Error('Invalid enquiry storage path');
      }

      await fs.appendFile(logPath, `${JSON.stringify(enquiryRecord)}\n`, 'utf8');

      // Optional outbound HTTPS webhook notification when configured by the site owner
      const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
      if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
        try {
          await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(enquiryRecord),
            signal: AbortSignal.timeout(4000),
          });
        } catch {
          // Persisted locally even if external webhook is unreachable
        }
      }

      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt: enquiryRecord.submittedAt,
        summary: {
          fullName,
          projectType,
          preferredContact,
          hasPhoto: enquiryRecord.hasPhoto,
        },
      });
    } catch (error) {
      console.error('Failed to process consultation enquiry:', error);
      res.status(500).json({
        error: 'We could not record your enquiry just now. Please try again or call 07855 552990.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        index: false,
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Layis Landscaping server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
