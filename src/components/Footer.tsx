import { ArrowUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, SERVICE_CATEGORIES, SITE_CONTACT } from '../data/siteContent';
import { BrandMark } from './BrandMark';
import { Reveal } from './Reveal';

type LegalModal = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModal>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#181A19] text-[#D7D6CF]">
      <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <Reveal className="lg:col-span-4">
            <a href="#home" aria-label="Layis Landscaping top of page">
              <BrandMark tone="light" />
            </a>
            <p className="mt-5 max-w-[38ch] text-sm leading-[1.7] text-[#C2C4BF]">
              Garden design and construction studio founded by Christopher Ballard and Layton Dyer. Creating tailored outdoor spaces across Tring, Hertfordshire and surrounding areas.
            </p>
            <p className="mt-4 text-xs text-[#9EA29D]">
              Service area: Tring, Wigginton, Berkhamsted, Hertfordshire and surrounding areas.
            </p>
          </Reveal>

          {/* Services Column */}
          <Reveal delay={60} className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#FFFFFF]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#service-${service.id}`}
                    className="text-[#C2C4BF] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Homepage Sections Column */}
          <Reveal delay={110} className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#FFFFFF]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#C2C4BF] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#show-garden"
                  className="text-[#C2C4BF] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  Wigginton Show Garden
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-[#C2C4BF] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  Client Feedback
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Contact & Social Column */}
          <Reveal delay={160} className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#FFFFFF]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="tabular-nums text-[#FFFFFF] transition-colors duration-150 hover:text-[#B7C9BE]"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="break-all text-[#C2C4BF] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li className="pt-2 flex items-center gap-5 text-sm">
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C2C4BF] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#FFFFFF] hover:decoration-white"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C2C4BF] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#FFFFFF] hover:decoration-white"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9EA29D]">
          <p>
            © {currentYear} {SITE_CONTACT.companyName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors duration-150 hover:text-[#FFFFFF] cursor-pointer"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors duration-150 hover:text-[#FFFFFF] cursor-pointer"
            >
              Website Terms
            </button>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#D7D6CF] transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Inline Legal Notice Modal (keeps single-page navigation clean with zero dead links) */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#111312]/80 p-5 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalModal(null);
          }}
        >
          <div className="panel-enter w-full max-w-xl bg-[#F7F7F5] p-6 sm:p-8 text-[#181A19] shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#DDDCD6] pb-4">
              <h3 id="legal-modal-title" className="font-display text-2xl font-medium">
                {legalModal === 'privacy' ? 'Privacy Notice' : 'Website Terms'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#DDDCD6] text-[#181A19] transition-colors duration-150 hover:bg-[#EDECE8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm leading-[1.7] text-[#4B524E]">
                <p>
                  When you submit a consultation enquiry to Layis Landscaping, we collect the contact details, postcode, project notes and any optional photograph you choose to provide.
                </p>
                <p>
                  This information is used solely to review your landscaping enquiry, confirm whether your location falls within our working area, and respond via your preferred contact method. We do not sell or share your personal details with third-party marketers.
                </p>
                <p>
                  To request access to or deletion of your enquiry details, contact{' '}
                  <a
                    href={SITE_CONTACT.emailHref}
                    className="font-medium text-[#234232] underline underline-offset-4"
                  >
                    {SITE_CONTACT.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-[1.7] text-[#4B524E]">
                <p>
                  Information published on this website provides a general overview of garden design and landscaping services offered by Layis Landscaping.
                </p>
                <p>
                  Every garden project is quoted individually following a site assessment and discussion of materials, levels, access and scope. Visits to the Wigginton show garden are strictly by prior arrangement.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
