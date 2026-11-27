import { useCallback, useMemo, useState } from 'react';
import { ContactSection, type ConsultationPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FoundersSection } from './components/FoundersSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { ShowGardenSection } from './components/ShowGardenSection';
import { TestimonialsAndAreaSection } from './components/TestimonialsAndAreaSection';
import { WhyChooseAndProcessSection } from './components/WhyChooseAndProcessSection';
import { NAV_ITEMS, type PortfolioCategory } from './data/siteContent';
import { useActiveSection } from './hooks/useScrollReveal';

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('All');
  const [consultationPrefill, setConsultationPrefill] =
    useState<ConsultationPrefill | null>(null);

  const scrollToElement = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenConsultation = useCallback(
    (projectType = 'Complete garden transformation', note?: string) => {
      setConsultationPrefill({
        projectType,
        note,
        nonce: Date.now(),
      });
      scrollToElement('contact');
    },
    [scrollToElement]
  );

  const handleExplorePortfolioCategory = useCallback(
    (category: PortfolioCategory) => {
      setPortfolioCategory(category);
      scrollToElement('our-work');
    },
    [scrollToElement]
  );

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#181A19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#234232] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F7F7F5]"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onRequestConsultation={() => handleOpenConsultation()}
      />

      <main id="main-content">
        <HeroSection onStartProject={() => handleOpenConsultation()} />

        <IntroSection />

        <ServicesSection
          onEnquireService={handleOpenConsultation}
          onExplorePortfolioCategory={handleExplorePortfolioCategory}
        />

        <PortfolioSection
          activeCategory={portfolioCategory}
          onCategoryChange={setPortfolioCategory}
          onEnquireProject={handleOpenConsultation}
        />

        <ShowGardenSection
          onArrangeVisit={() =>
            handleOpenConsultation(
              'Show garden visit',
              'I would like to confirm availability and arrange a private visit to the Wigginton show garden.'
            )
          }
        />

        <FoundersSection />

        <WhyChooseAndProcessSection
          onStartConversation={() =>
            handleOpenConsultation(
              'Garden design',
              'I would like to arrange an initial conversation to discuss ideas for my garden.'
            )
          }
        />

        <TestimonialsAndAreaSection />

        <ContactSection prefill={consultationPrefill} />
      </main>

      <Footer />
    </div>
  );
}
