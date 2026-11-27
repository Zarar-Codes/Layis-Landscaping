import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onRequestConsultation: () => void;
}

export function Header({ activeSection, onRequestConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const overHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ease-out ${
        overHero
          ? 'bg-gradient-to-b from-[#111312]/65 to-transparent text-[#F7F7F5] border-b border-transparent'
          : 'bg-[#F7F7F5]/95 backdrop-blur-md text-[#181A19] border-b border-[#DDDCD6]'
      }`}
    >
      <div className="mx-auto flex h-[64px] lg:h-[72px] max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand Mark (single clean element) */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label="Layis Landscaping home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-sm"
        >
          <BrandMark tone={overHero ? 'light' : 'dark'} />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  overHero
                    ? isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#F7F7F5]/85 hover:text-[#FFFFFF]'
                    : isActive
                      ? 'text-[#181A19]'
                      : 'text-[#4B524E] hover:text-[#181A19]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestConsultation();
            }}
            className={`hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
              overHero
                ? 'bg-[#F7F7F5] text-[#181A19] hover:bg-[#FFFFFF]'
                : 'bg-[#234232] text-[#F7F7F5] hover:bg-[#1A3326]'
            }`}
          >
            Arrange a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center lg:hidden transition-colors duration-150 cursor-pointer ${
              overHero
                ? 'text-[#F7F7F5] hover:bg-white/10'
                : 'text-[#181A19] hover:bg-[#EDECE8]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden overflow-hidden border-t border-[#DDDCD6] bg-[#F7F7F5] text-[#181A19] transition-[max-height,opacity] duration-200 ease-out ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#DDDCD6]/70 py-2.5 text-base font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#234232]' : 'text-[#181A19] hover:text-[#234232]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => {
              setMobileOpen(false);
              onRequestConsultation();
            }}
            className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] cursor-pointer"
          >
            Arrange a Consultation
          </button>
        </nav>
      </div>
    </header>
  );
}
