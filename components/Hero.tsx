import React, { useState, useEffect, useRef, useMemo, useId } from 'react';
import { m, AnimatePresence, useInView } from 'framer-motion';
import { ENTRANCE_MARGIN } from './useEntrance';
import { TRANSLATIONS } from '../data/translations';
import { Lang } from '../types';

export type IntroStage = 'loading' | 'morphing' | 'done';

interface HeroProps {
  lang: Lang;
  introStage: IntroStage;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Hero: React.FC<HeroProps> = ({ lang, introStage }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const section = useRef<HTMLElement>(null);
  const heroInView = useInView(section, { margin: ENTRANCE_MARGIN });
  const [currentIndex, setCurrentIndex] = useState(0);
  const goldGradId = useId();

  // Stage-driven choreography:
  // - 'loading': Hero rests silently behind intro at exact target coordinates
  // - 'morphing': Loading emblem glides & expands into [data-hero-emblem] while Hero content blooms around it
  // - 'done': Seamless zero-frame handoff to Hero's emblem + gentle levitation
  const revealContent = introStage !== 'loading';
  const emblemHandedOff = introStage === 'done';
  const showHero = emblemHandedOff && heroInView;
  const phrases = t.hero.phrases;

  // Deterministic memoized starfield — never re-randomized on state updates
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        top: `${((i * 37 + 11) % 96) + 2}%`,
        left: `${((i * 53 + 7) % 96) + 2}%`,
        size: `${1 + (i % 3) * 0.65}px`,
        duration: `${3.2 + (i % 5) * 1.1}s`,
      })),
    []
  );

  useEffect(() => {
    setCurrentIndex(0);
  }, [lang]);

  useEffect(() => {
    if (!showHero) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [phrases.length, showHero]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={section}
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#050507] pb-16 pt-28"
    >
      {/* Ambient Gold Radial Glow */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={revealContent ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
        transition={{ duration: 1.15, ease: EASE_LUXURY }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#d4af37]/[0.07] blur-[120px]"
      />

      {/* Stable Starfield */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={
              {
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                '--duration': star.duration,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="flex flex-col items-center">
          {/* 1. Shared-Element Target Emblem — zero offset before handoff so getBoundingClientRect() is pixel-exact */}
          <div
            className="relative mb-6 gold-glow sm:mb-8"
            style={{ opacity: emblemHandedOff ? 1 : 0 }}
          >
            <m.div
              animate={emblemHandedOff ? { y: [0, -10, 0] } : { y: 0 }}
              transition={
                emblemHandedOff
                  ? { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }
                  : { duration: 0 }
              }
            >
              <svg
                data-hero-emblem
                viewBox="0 0 160 280"
                aria-hidden="true"
                className="aspect-[160/280] w-[clamp(4.75rem,16svh,7.5rem)] sm:w-[clamp(5.75rem,22svh,10.5rem)]"
              >
                <defs>
                  <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8860b" />
                    <stop offset="25%" stopColor="#f6e05e" />
                    <stop offset="50%" stopColor="#d4af37" />
                    <stop offset="75%" stopColor="#f6e05e" />
                    <stop offset="100%" stopColor="#b8860b" />
                  </linearGradient>
                </defs>
                <path
                  d="M 115,20 L 45,90 L 115,160 L 45,230"
                  fill="none"
                  stroke={`url(#${goldGradId})`}
                  strokeWidth="24"
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                />
                <rect
                  x="71"
                  y="252"
                  width="18"
                  height="18"
                  fill={`url(#${goldGradId})`}
                  transform="rotate(45 80 261)"
                />
              </svg>
            </m.div>
          </div>

          {/* 2. Wordmark + Expanding Gold Hairline (blooms underneath as the shared emblem glides into place) */}
          <div className="mb-5 flex flex-col items-center sm:mb-7">
            <m.h1
              dir="ltr"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={revealContent ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{ duration: 0.68, delay: 0.18, ease: EASE_LUXURY }}
              className="font-serif-lux font-bold text-5xl sm:text-6xl md:text-8xl uppercase tracking-[0.16em] leading-none"
            >
              <span className="gold-metallic inline-block">Not Null</span>
            </m.h1>
            <m.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={revealContent ? { scaleX: 1, opacity: 1 } : undefined}
              transition={{ duration: 0.78, delay: 0.28, ease: EASE_LUXURY }}
              className="h-px w-44 bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent mt-5"
            />
          </div>

          {/* 3. Dynamic Subtitle */}
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            animate={revealContent ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.62, delay: 0.3, ease: EASE_LUXURY }}
            className={`text-xl sm:text-2xl md:text-3xl font-light mb-9 sm:mb-11 tracking-wide text-neutral-200 flex flex-wrap justify-center items-center gap-x-2 gap-y-1 max-w-3xl ${
              isRtl ? 'font-reem leading-relaxed' : 'font-serif-lux leading-snug'
            }`}
          >
            <span>{t.hero.subtitle_prefix}</span>
            <span className="relative inline-flex items-center justify-center overflow-hidden min-h-[1.65em] py-0.5 px-1">
              <AnimatePresence mode="wait">
                <m.span
                  key={`${lang}-${currentIndex}`}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="gold-metallic font-bold"
                >
                  {phrases[currentIndex]}
                </m.span>
              </AnimatePresence>
            </span>
          </m.h2>

          {/* 4. Staggered CTA Buttons */}
          <m.div
            initial={{ opacity: 0, y: 22, scale: 0.95 }}
            animate={revealContent ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_LUXURY }}
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto ${
              isRtl ? 'font-reem' : 'font-english font-semibold'
            }`}
          >
            <m.button
              type="button"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('services')}
              className="btn-gold w-full sm:w-auto px-10 py-4 text-base sm:text-lg rounded-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
            >
              {t.hero.cta_start}
            </m.button>
            <m.button
              type="button"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('projects')}
              className="btn-gold-outline w-full sm:w-auto px-10 py-4 text-base sm:text-lg rounded-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
            >
              {t.hero.cta_work}
            </m.button>
          </m.div>

          {/* 5. Trust Highlights Strip with Expanding Divider & Cascading Items */}
          <div className="mt-12 sm:mt-14 w-full max-w-3xl">
            <m.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={revealContent ? { scaleX: 1, opacity: 1 } : undefined}
              transition={{ duration: 0.78, delay: 0.5, ease: EASE_LUXURY }}
              className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent mb-8"
            />
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-neutral-400">
              {t.hero.highlights.map((item, idx) => (
                <m.li
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  animate={revealContent ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.52,
                    delay: 0.54 + idx * 0.08,
                    ease: EASE_LUXURY,
                  }}
                  className="inline-flex items-center gap-2.5"
                >
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                  <span>{item}</span>
                </m.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
