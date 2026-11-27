import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  Mail,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  GARDEN_SIZES,
  PROJECT_TYPES,
  SITE_CONTACT,
} from '../data/siteContent';
import { Reveal } from './Reveal';

export interface ConsultationPrefill {
  projectType: string;
  note?: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill: ConsultationPrefill | null;
}

interface PhotoAttachment {
  name: string;
  sizeLabel: string;
  dataUrl: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  projectType: string;
  preferredContact: string;
  hasPhoto: boolean;
}

const CONTACT_METHODS = ['Phone', 'Email', 'Either'] as const;

async function compressImageToDataUrl(file: File): Promise<PhotoAttachment> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Please choose a JPEG, PNG or WebP photograph.');
  }

  // Load into an offscreen image and resize down to a lightweight max dimension (1400px)
  // so mobile uploads remain fast without exceeding server limits.
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error('The selected image could not be read.'));
      element.src = objectUrl;
    });

    const maxSide = 1400;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not process image in this browser.');
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    if (approxBytes > 2.8 * 1024 * 1024) {
      throw new Error('Photograph is still too large after compression. Please select a smaller file.');
    }

    const kb = Math.max(1, Math.round(approxBytes / 1024));
    return {
      name: file.name,
      sizeLabel: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
      dataUrl,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ContactSection({ prefill }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [gardenSize, setGardenSize] = useState<string>('');
  const [requirements, setRequirements] = useState('');
  const [preferredContact, setPreferredContact] = useState<(typeof CONTACT_METHODS)[number]>('Either');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState<PhotoAttachment | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setReceipt(null);
    if (prefill.projectType && PROJECT_TYPES.includes(prefill.projectType as (typeof PROJECT_TYPES)[number])) {
      setProjectType(prefill.projectType);
    }
    if (prefill.note) {
      setRequirements((prev) => (prev.trim().length > 0 ? prev : prefill.note!));
    }
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    clearFieldError('photo');
    setFormError(null);

    try {
      const processed = await compressImageToDataUrl(file);
      setPhoto(processed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to attach this photograph.';
      setFieldErrors((prev) => ({ ...prev, photo: msg }));
      setPhoto(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const validateClientSide = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/[\s()+-]/g, '');
    if (!/^\d{9,15}$/.test(digits)) {
      errors.phone = 'Please enter a valid telephone number.';
    }
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(postcode.trim())) {
      errors.postcode = 'Please enter a valid UK postcode (for example, HP23 5AA).';
    }
    if (requirements.trim().length < 10) {
      errors.requirements = 'Please briefly describe your project requirements.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const errors = validateClientSide();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please review the highlighted fields before sending your enquiry.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          postcode: postcode.trim().toUpperCase(),
          projectType,
          gardenSize: gardenSize || undefined,
          requirements: requirements.trim(),
          preferredContact,
          message: message.trim() || undefined,
          photo: photo ? { name: photo.name, dataUrl: photo.dataUrl } : undefined,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(
          typeof payload?.error === 'string'
            ? payload.error
            : 'Unable to send your enquiry right now. Please call 07855 552990.'
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt,
        fullName: payload.summary?.fullName ?? fullName.trim(),
        projectType: payload.summary?.projectType ?? projectType,
        preferredContact: payload.summary?.preferredContact ?? preferredContact,
        hasPhoto: Boolean(payload.summary?.hasPhoto),
      });

      setFullName('');
      setEmail('');
      setPhone('');
      setPostcode('');
      setGardenSize('');
      setRequirements('');
      setMessage('');
      setPhoto(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setFormError(
        'A connection error prevented your enquiry from being sent. Please try again or call 07855 552990.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-2 block w-full border border-[#CFCDB8] bg-[#FFFFFF] px-4 py-3 text-sm text-[#181A19] placeholder:text-[#7A817D] transition-colors duration-150 focus:border-[#234232] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-defer bg-[#F7F7F5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Consultation Context & Direct Contact */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Reveal>
                <p className="text-sm font-medium text-[#234232]">
                  Consultation &amp; Enquiries
                </p>
              </Reveal>
              <Reveal delay={70}>
                <h2
                  id="contact-heading"
                  className="mt-3 font-display text-[clamp(2.25rem,3.9vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
                >
                  Let’s Start Planning Your Garden.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-5 max-w-[50ch] text-base leading-[1.7] text-[#4B524E]">
                  Whether you’re considering a complete garden transformation, a new patio, an outdoor kitchen or a few carefully chosen improvements, tell us about your project and arrange an initial conversation.
                </p>
              </Reveal>

              {/* Direct Contact Channels */}
              <Reveal delay={160}>
                <div className="mt-10 divide-y divide-[#DDDCD6] border-y border-[#DDDCD6]">
                  <a
                    href={SITE_CONTACT.phoneHref}
                    className="group flex items-center justify-between py-5 transition-colors duration-150 hover:text-[#234232]"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#4B524E]">
                        Telephone
                      </span>
                      <span className="mt-1 block font-display text-2xl font-medium tabular-nums text-[#181A19] group-hover:text-[#234232]">
                        {SITE_CONTACT.phoneDisplay}
                      </span>
                    </div>
                    <Phone className="h-4 w-4 text-[#8C7A5B]" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONTACT.emailHref}
                    className="group flex items-center justify-between py-5 transition-colors duration-150 hover:text-[#234232]"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#4B524E]">
                        Email
                      </span>
                      <span className="mt-1 block text-base font-medium text-[#181A19] break-all group-hover:text-[#234232]">
                        {SITE_CONTACT.email}
                      </span>
                    </div>
                    <Mail className="h-4 w-4 text-[#8C7A5B] shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="mt-10 lg:mt-14">
              <div className="border border-[#DDDCD6] bg-[#FFFFFF] p-6 sm:p-7">
                <p className="text-xs font-semibold text-[#181A19]">
                  Helpful details to share
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4B524E]">
                  <li>· Your project postcode so we can confirm coverage</li>
                  <li>· How you would like to use the finished space</li>
                  <li>· Any existing garden drawings or photographs of the plot</li>
                  <li>· Whether you would also like to arrange a Wigginton show garden visit</li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Structured Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="border border-[#DDDCD6] bg-[#FFFFFF] p-6 sm:p-10">
                {receipt ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="panel-enter py-6"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center bg-[#234232] text-[#F7F7F5]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-medium text-[#181A19]">
                      Thank you, {receipt.fullName}. Your enquiry has been received.
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-sm leading-[1.7] text-[#4B524E]">
                      We have recorded your consultation request for{' '}
                      <span className="font-medium text-[#181A19]">{receipt.projectType}</span>{' '}
                      and noted your preferred contact method ({receipt.preferredContact}).
                      {receipt.hasPhoto ? ' Your project photograph was safely attached.' : ''}
                    </p>

                    <div className="mt-6 border-y border-[#DDDCD6] py-4 text-sm text-[#4B524E] flex flex-wrap gap-x-8 gap-y-2">
                      <div>
                        <span className="text-xs text-[#7A817D] block">Reference</span>
                        <span className="font-medium tabular-nums text-[#181A19]">
                          {receipt.referenceId}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#7A817D] block">Direct telephone</span>
                        <a
                          href={SITE_CONTACT.phoneHref}
                          className="font-medium tabular-nums text-[#234232] underline underline-offset-4"
                        >
                          {SITE_CONTACT.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="mt-8 inline-flex min-h-[44px] items-center border border-[#181A19] px-6 py-2.5 text-sm font-medium text-[#181A19] transition-colors duration-150 hover:bg-[#181A19] hover:text-[#F7F7F5] cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="border-b border-[#DDDCD6] pb-5">
                      <h3 className="font-display text-2xl font-medium text-[#181A19]">
                        Request a Consultation
                      </h3>
                      <p className="mt-1 text-xs text-[#4B524E]">
                        Fields marked with * are required.
                      </p>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="mt-6 flex items-start gap-3 border border-[#8B2E2E]/30 bg-[#FDF5F5] px-4 py-3.5 text-sm text-[#7A1F1F]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-full-name"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Full name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="enquiry-full-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            clearFieldError('fullName');
                          }}
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          placeholder="e.g. Sarah Bennett"
                          className={`${inputBaseClass} ${
                            fieldErrors.fullName ? 'border-[#8B2E2E]' : ''
                          }`}
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1.5 text-xs text-[#7A1F1F]">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Email address *
                        </label>
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError('email');
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          placeholder="name@example.co.uk"
                          className={`${inputBaseClass} ${
                            fieldErrors.email ? 'border-[#8B2E2E]' : ''
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs text-[#7A1F1F]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Phone number *
                        </label>
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            clearFieldError('phone');
                          }}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          placeholder="e.g. 07700 900123"
                          className={`${inputBaseClass} ${
                            fieldErrors.phone ? 'border-[#8B2E2E]' : ''
                          }`}
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1.5 text-xs text-[#7A1F1F]">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-postcode"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Project postcode *
                        </label>
                        <input
                          id="enquiry-postcode"
                          name="postcode"
                          type="text"
                          autoComplete="postal-code"
                          required
                          value={postcode}
                          onChange={(e) => {
                            setPostcode(e.target.value);
                            clearFieldError('postcode');
                          }}
                          aria-invalid={Boolean(fieldErrors.postcode)}
                          placeholder="e.g. HP23 5AA"
                          className={`${inputBaseClass} uppercase ${
                            fieldErrors.postcode ? 'border-[#8B2E2E]' : ''
                          }`}
                        />
                        {fieldErrors.postcode && (
                          <p className="mt-1.5 text-xs text-[#7A1F1F]">
                            {fieldErrors.postcode}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-project-type"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Type of landscaping project *
                        </label>
                        <select
                          id="enquiry-project-type"
                          name="projectType"
                          value={projectType}
                          onChange={(e) => {
                            setProjectType(e.target.value);
                            clearFieldError('projectType');
                          }}
                          className={inputBaseClass}
                        >
                          {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-garden-size"
                          className="block text-xs font-semibold text-[#181A19]"
                        >
                          Approximate garden size (optional)
                        </label>
                        <select
                          id="enquiry-garden-size"
                          name="gardenSize"
                          value={gardenSize}
                          onChange={(e) => setGardenSize(e.target.value)}
                          className={inputBaseClass}
                        >
                          <option value="">Select approximate size</option>
                          {GARDEN_SIZES.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Contact Method */}
                    <fieldset className="mt-5">
                      <legend className="text-xs font-semibold text-[#181A19]">
                        Preferred contact method *
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CONTACT_METHODS.map((method) => {
                          const selected = preferredContact === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPreferredContact(method)}
                              aria-pressed={selected}
                              className={`min-h-[42px] px-4 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer ${
                                selected
                                  ? 'border-[#234232] bg-[#234232] text-[#F7F7F5]'
                                  : 'border-[#CFCDB8] bg-[#FFFFFF] text-[#4B524E] hover:border-[#181A19] hover:text-[#181A19]'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="mt-5">
                      <label
                        htmlFor="enquiry-requirements"
                        className="block text-xs font-semibold text-[#181A19]"
                      >
                        Project requirements *
                      </label>
                      <textarea
                        id="enquiry-requirements"
                        name="requirements"
                        rows={3}
                        required
                        value={requirements}
                        onChange={(e) => {
                          setRequirements(e.target.value);
                          clearFieldError('requirements');
                        }}
                        aria-invalid={Boolean(fieldErrors.requirements)}
                        placeholder="Tell us what you are looking to build or redesign—such as paving, levels, outdoor kitchen, pergola, driveway or planting."
                        className={`${inputBaseClass} resize-y ${
                          fieldErrors.requirements ? 'border-[#8B2E2E]' : ''
                        }`}
                      />
                      {fieldErrors.requirements && (
                        <p className="mt-1.5 text-xs text-[#7A1F1F]">
                          {fieldErrors.requirements}
                        </p>
                      )}
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-semibold text-[#181A19]"
                      >
                        Additional message (optional)
                      </label>
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Any preferred times for a call, access notes, or existing designer drawings."
                        className={`${inputBaseClass} resize-y`}
                      />
                    </div>

                    {/* Optional Project Photograph Upload */}
                    <div className="mt-5">
                      <span className="block text-xs font-semibold text-[#181A19]">
                        Optional project photograph
                      </span>
                      <p className="mt-1 text-xs text-[#4B524E]">
                        Attach a photograph of your current garden or site (JPEG, PNG or WebP, optimised automatically before sending).
                      </p>

                      {photo ? (
                        <div className="mt-2.5 flex items-center justify-between gap-4 border border-[#DDDCD6] bg-[#F7F7F5] p-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={photo.dataUrl}
                              alt="Uploaded garden preview"
                              className="h-12 w-16 shrink-0 object-cover border border-[#DDDCD6]"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-[#181A19]">
                                {photo.name}
                              </p>
                              <p className="text-xs text-[#4B524E]">
                                Ready to attach · {photo.sizeLabel}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPhoto(null);
                              if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            aria-label="Remove attached photograph"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#DDDCD6] bg-[#FFFFFF] text-[#4B524E] transition-colors duration-150 hover:text-[#7A1F1F] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label
                          htmlFor="enquiry-photo"
                          className="mt-2.5 flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 border border-dashed border-[#B7B4A6] bg-[#F7F7F5] px-4 py-3 text-xs font-medium text-[#4B524E] transition-colors duration-150 hover:border-[#234232] hover:text-[#181A19]"
                        >
                          <ImagePlus className="h-4 w-4 text-[#234232]" aria-hidden="true" />
                          <span>Choose a garden photograph</span>
                          <input
                            ref={fileInputRef}
                            id="enquiry-photo"
                            name="photo"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handlePhotoChange}
                            className="sr-only"
                          />
                        </label>
                      )}

                      {fieldErrors.photo && (
                        <p className="mt-1.5 text-xs text-[#7A1F1F]">{fieldErrors.photo}</p>
                      )}
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#DDDCD6] pt-6">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#234232] px-8 py-3.5 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap cursor-pointer"
                      >
                        <span>
                          {isSubmitting ? 'Sending Enquiry…' : 'Request a Consultation'}
                        </span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                      <p className="text-xs text-[#4B524E]">
                        Your details are used solely to respond to your garden enquiry.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
