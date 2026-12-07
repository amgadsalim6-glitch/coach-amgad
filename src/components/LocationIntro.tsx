import { Crosshair, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import { sliceUnicodeChars, splitTypedBrand } from '../utils/typewriter';

interface LocationIntroProps {
  lang: Language;
  onComplete: () => void;
}

type IntroStage = 0 | 1 | 2 | 3;

function useTypedCount(
  text: string,
  active: boolean,
  speedMs: number,
  reducedMotion: boolean | null
) {
  const totalChars = useMemo(() => Array.from(text).length, [text]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    if (reducedMotion) {
      setCount(totalChars);
      return;
    }

    setCount(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= totalChars) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [active, reducedMotion, speedMs, totalChars]);

  return Math.min(count, totalChars);
}

export function LocationIntro({ lang, onComplete }: LocationIntroProps) {
  const [stage, setStage] = useState<IntroStage>(0);
  const prefersReducedMotion = useReducedMotion();
  const t = getTranslations(lang);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage(3);
      const quickTimer = window.setTimeout(onComplete, 950);
      return () => window.clearTimeout(quickTimer);
    }

    const t1 = window.setTimeout(() => setStage(1), 1050);
    const t2 = window.setTimeout(() => setStage(2), 1950);
    const t3 = window.setTimeout(() => setStage(3), 3150);
    const tEnd = window.setTimeout(onComplete, 4900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tEnd);
    };
  }, [onComplete, prefersReducedMotion]);

  const searchingTypedCount = useTypedCount(
    t.intro.searching,
    stage === 0,
    34,
    prefersReducedMotion
  );
  const countryTypedCount = useTypedCount(
    t.intro.country,
    stage === 1,
    70,
    prefersReducedMotion
  );
  const cityTypedCount = useTypedCount(
    t.intro.city,
    stage === 2,
    50,
    prefersReducedMotion
  );
  const brandTypedCount = useTypedCount(
    'COACH AMGAD',
    stage === 3,
    72,
    prefersReducedMotion
  );

  const brandSegments = splitTypedBrand(brandTypedCount);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 bg-[#061B32] text-[#F4F8FC] flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Architectural Map Grid & Radial Spotlight */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.18, opacity: 0.45 }}
        animate={{
          scale: stage >= 2 ? 1 : 1.08,
          opacity: stage >= 2 ? 0.85 : 0.65,
        }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 intro-scan-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-cyan-glow"
      />

      {/* Precision Axis Crosshair Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#39D5F5]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#39D5F5]/20 to-transparent"
      />

      {/* Horizontal Scanning Laser */}
      {!prefersReducedMotion && stage < 3 ? (
        <motion.div
          aria-hidden="true"
          initial={{ y: '-42vh', opacity: 0.2 }}
          animate={{ y: '42vh', opacity: [0.12, 0.55, 0.12] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#39D5F5] to-transparent"
        />
      ) : null}

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-5 end-5 sm:top-8 sm:end-8 z-20 inline-flex items-center justify-center px-3 py-2 bg-transparent border-0 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#F4F8FC] hover:text-[#8CEBFF] hover:underline hover:underline-offset-8 hover:decoration-[#39D5F5] hover:drop-shadow-[0_0_10px_rgba(57,213,245,0.65)] transition-all cursor-pointer min-h-[44px]"
      >
        {t.intro.skipButton}
      </button>

      {/* Center Stage Content */}
      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        {/* Professional GPS Radar -> Locked MapPin Sequence */}
        {stage < 3 ? (
          <div className="mb-7 sm:mb-8 relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
            {/* Expanding Sonar Pulse Rings */}
            {!prefersReducedMotion ? (
              <>
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [0.7, 1.45], opacity: [0.5, 0] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-[#39D5F5]/45"
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [0.65, 1.3], opacity: [0.45, 0] }}
                  transition={{
                    duration: 1.7,
                    delay: 0.6,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute inset-2 rounded-full border border-[#8CEBFF]/35"
                />
              </>
            ) : null}

            {/* Outer Calibration Ring */}
            <div
              className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border transition-all duration-500 flex items-center justify-center ${
                stage === 2
                  ? 'border-[#39D5F5] bg-[#092642]/90 shadow-[0_0_32px_rgba(57,213,245,0.42)]'
                  : 'border-[#39D5F5]/40 bg-[#092642]/55'
              }`}
            >
              {/* Rotating Radar Sweep */}
              {!prefersReducedMotion && stage < 2 ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#39D5F5] border-r-[#8CEBFF]/40"
                />
              ) : null}

              {/* Inner Precision Ring */}
              <div className="absolute inset-2.5 rounded-full border border-dashed border-[#39D5F5]/30" />

              {/* Center Icon Transition: Crosshair -> Pin Drop Lock */}
              {stage === 0 ? (
                <Crosshair className="w-6 h-6 text-[#8CEBFF]" />
              ) : (
                <motion.div
                  key={`pin-stage-${stage}`}
                  initial={
                    prefersReducedMotion ? false : { y: -10, scale: 0.85, opacity: 0.5 }
                  }
                  animate={{ y: 0, scale: stage === 2 ? 1.1 : 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-center justify-center"
                >
                  <MapPin
                    className={`w-7 h-7 sm:w-8 sm:h-8 ${
                      stage === 2
                        ? 'text-[#39D5F5] drop-shadow-[0_0_12px_rgba(57,213,245,0.75)]'
                        : 'text-[#8CEBFF]'
                    }`}
                  />
                </motion.div>
              )}
            </div>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {stage === 0 ? (
            <motion.p
              key="stage-0"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="font-display text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-[#8CEBFF] min-h-[2rem] flex items-center justify-center"
            >
              <span>{sliceUnicodeChars(t.intro.searching, searchingTypedCount)}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-[1.05em] bg-[#39D5F5] ms-1.5 animate-typing-cursor"
              />
            </motion.p>
          ) : null}

          {stage === 1 ? (
            <motion.p
              key="stage-1"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.22 }}
              className="font-display text-4xl sm:text-6xl font-extrabold tracking-[0.16em] uppercase text-[#F4F8FC] min-h-[3.2rem] sm:min-h-[4rem] flex items-center justify-center"
            >
              <span>{sliceUnicodeChars(t.intro.country, countryTypedCount)}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[3px] h-[0.92em] bg-[#39D5F5] ms-1.5 animate-typing-cursor"
              />
            </motion.p>
          ) : null}

          {stage === 2 ? (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.24 }}
              className="flex flex-col items-center gap-3"
            >
              <p className="font-display text-4xl sm:text-6xl font-extrabold tracking-[0.14em] uppercase text-[#39D5F5] min-h-[3.2rem] sm:min-h-[4rem] flex items-center justify-center drop-shadow-[0_0_18px_rgba(57,213,245,0.35)]">
                <span>{sliceUnicodeChars(t.intro.city, cityTypedCount)}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.92em] bg-[#F4F8FC] ms-1.5 animate-typing-cursor"
                />
              </p>

              <p
                dir="ltr"
                className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#8CEBFF]/80 uppercase tabular-nums"
              >
                30.0444° N · 31.2357° E
              </p>
            </motion.div>
          ) : null}

          {stage === 3 ? (
            <motion.div
              key="stage-3"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="w-fit max-w-[92vw] mx-auto px-6 py-5 sm:px-10 sm:py-7 md:px-12 md:py-8 rounded-xl bg-[#092642] border border-[#39D5F5]/75 shadow-[0_0_55px_rgba(57,213,245,0.34)] flex items-center justify-center"
            >
              <div
                dir="ltr"
                className="grid place-items-center font-display text-[1.9rem] sm:text-5xl md:text-6xl font-extrabold tracking-[0.1em] sm:tracking-[0.12em] ps-[0.1em] sm:ps-[0.12em] uppercase whitespace-nowrap leading-none"
              >
                {/* Invisible reservation prevents box width jitter during typing */}
                <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-pre">
                  COACH AMGAD
                </span>

                <p className="col-start-1 row-start-1 whitespace-pre">
                  <span className="text-[#F4F8FC]">{brandSegments.firstPart}</span>
                  <span className="text-[#39D5F5]">{brandSegments.secondPart}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-block align-[-0.06em] w-[3px] h-[0.86em] bg-[#39D5F5] ms-1 animate-typing-cursor ${
                      brandSegments.isComplete ? 'opacity-70' : 'opacity-100'
                    }`}
                  />
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
