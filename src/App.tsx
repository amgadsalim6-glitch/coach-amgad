import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { LocationIntro } from './components/LocationIntro';
import { TermsModal } from './components/TermsModal';
import { useLanguage } from './hooks/useLanguage';
import { useTermsGate } from './hooks/useTermsGate';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';
import { MotivationalMarquee } from './sections/MotivationalMarquee';
import { Navbar } from './sections/Navbar';
import { PackagesSection } from './sections/PackagesSection';
import { StatisticsSection } from './sections/StatisticsSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { TransformationsSection } from './sections/TransformationsSection';

export default function App() {
  const { lang, toggleLang } = useLanguage();
  const {
    hasAccepted,
    isReviewModalOpen,
    acceptTerms,
    openTermsReview,
    closeTermsReview,
  } = useTermsGate();

  const [showIntro, setShowIntro] = useState(false);

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    slides: LightboxSlide[];
    activeIndex: number;
  }>({
    isOpen: false,
    slides: [],
    activeIndex: 0,
  });

  const handleAcceptTerms = () => {
    acceptTerms();
    setShowIntro(true);
  };

  const handleOpenLightbox = (
    slides: LightboxSlide[],
    initialIndex: number = 0
  ) => {
    setLightboxState({
      isOpen: true,
      slides,
      activeIndex: initialIndex,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  if (!hasAccepted) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen w-full overflow-hidden bg-[#061B32] text-[#F4F8FC]">
          <div
            aria-hidden="true"
            inert
            className="pointer-events-none select-none"
          >
            <Navbar lang={lang} onToggleLang={toggleLang} />
            <HeroSection lang={lang} />
          </div>

          <TermsModal
            lang={lang}
            onToggleLang={toggleLang}
            mode="gate"
            onAccept={handleAcceptTerms}
          />
        </div>
      </MotionConfig>
    );
  }

  if (showIntro) {
    return (
      <MotionConfig reducedMotion="user">
        <LocationIntro lang={lang} onComplete={() => setShowIntro(false)} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#061B32] text-[#F4F8FC]">
        <Navbar lang={lang} onToggleLang={toggleLang} />

        <main className="flex-1">
          <HeroSection lang={lang} />
          <StatisticsSection lang={lang} />
          <MotivationalMarquee lang={lang} />
          <TransformationsSection
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
          />
          <TestimonialsSection
            lang={lang}
            onOpenLightbox={handleOpenLightbox}
          />
          <PackagesSection lang={lang} />
          <FinalCtaSection lang={lang} />
          <FaqSection lang={lang} />
        </main>

        <Footer lang={lang} onOpenTerms={openTermsReview} />
      </div>

      {isReviewModalOpen ? (
        <TermsModal
          lang={lang}
          onToggleLang={toggleLang}
          mode="review"
          onAccept={handleAcceptTerms}
          onCloseReview={closeTermsReview}
        />
      ) : null}

      <LightboxModal
        isOpen={lightboxState.isOpen}
        slides={lightboxState.slides}
        activeIndex={lightboxState.activeIndex}
        lang={lang}
        onClose={handleCloseLightbox}
        onIndexChange={(idx) =>
          setLightboxState((prev) => ({ ...prev, activeIndex: idx }))
        }
      />
    </MotionConfig>
  );
}
