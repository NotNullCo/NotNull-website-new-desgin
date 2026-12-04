
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ENTRANCE_MARGIN } from './useEntrance';
import { TRANSLATIONS } from '../constants';

interface HeroProps {
  lang: 'ar' | 'en';
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const section = useRef<HTMLElement>(null);
  const heroInView = useInView(section, { margin: ENTRANCE_MARGIN });
  const reduceMotion = useReducedMotion();
  const [introFinished, setIntroFinished] = useState(false);
  const showHero = introFinished && heroInView;

  const phrases = {
    ar: ['بفخامة المسند', 'بإبداع تقني', 'برؤية مستقبلية', 'بدقة متناهية', 'بشغف الابتكار'],
    en: ['Musnad Luxury', 'Tech Creativity', 'Future Vision', 'Extreme Precision', 'Innovation Passion']
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intro = document.querySelector('[data-site-intro]');
    if (!intro || getComputedStyle(intro).visibility === 'hidden' || getComputedStyle(intro).animationName === 'none') {
      setIntroFinished(true);
      return;
    }

    const finish = (event: Event) => {
      if (event.target === intro) setIntroFinished(true);
    };
    intro.addEventListener('animationend', finish);
    intro.addEventListener('animationcancel', finish);
    return () => {
      intro.removeEventListener('animationend', finish);
      intro.removeEventListener('animationcancel', finish);
    };
  }, []);

  useEffect(() => {
    if (!showHero) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases[lang].length);
    }, 1500);
    return () => clearInterval(timer);
  }, [lang, showHero]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={section} id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black pb-12 pt-32">
      <div className="absolute inset-0 z-0">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2}px`,
              height: `${Math.random() * 2}px`,
              '--duration': `${3 + Math.random() * 5}s`
            } as any}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0.35, y: reduceMotion ? 0 : 20 }}
          animate={showHero ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reduceMotion ? 0.45 : 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-6 gold-glow sm:mb-8">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 160 280" className="w-[clamp(5.25rem,17svh,8rem)] sm:w-[clamp(6rem,24svh,12rem)]">
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8860b" />
                    <stop offset="25%" stopColor="#f6e05e" />
                    <stop offset="50%" stopColor="#d4af37" />
                    <stop offset="75%" stopColor="#f6e05e" />
                    <stop offset="100%" stopColor="#b8860b" />
                  </linearGradient>
                </defs>
                <path d="M 115,20 L 45,90 L 115,160 L 45,230" fill="none" stroke="url(#goldGradient)" strokeWidth="24" strokeLinecap="butt" strokeLinejoin="miter" />
                <rect x="71" y="252" width="18" height="18" fill="url(#goldGradient)" transform="rotate(45 80 261)" />
              </svg>
            </motion.div>
          </div>

          <div className="mb-6 flex flex-col items-center sm:mb-8">
            <h1 className="font-gothic text-5xl md:text-9xl text-[#d4af37] tracking-tight lowercase leading-none">
              not null
            </h1>
            <div className="h-px w-40 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent mt-4"></div>
          </div>

          <h2 className={`text-xl md:text-3xl font-light mb-8 sm:mb-12 tracking-wide text-gray-300 min-h-[3.5rem] flex flex-wrap justify-center items-center ${isRtl ? 'font-reem leading-relaxed' : 'font-serif-lux'}`}>
            <span>{t.hero.subtitle.split(' ').slice(0, -2).join(' ')}&nbsp;</span>
            <div className="relative inline-block overflow-hidden h-[1.2em] min-w-[max-content]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="gold-metallic font-bold"
                >
                  {phrases[lang][currentIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h2>

          <div className={`flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-8 ${isRtl ? 'font-reem' : 'font-english font-semibold'}`}>
            <button
              onClick={() => scrollToSection('services')}
              className="px-12 py-4 text-lg bg-[#d4af37] text-black hover:bg-[#f6e05e] transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(212,175,55,0.2)] active:scale-95"
            >
              {t.hero.cta_start}
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-12 py-4 text-lg border border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37]/10 transition-all active:scale-95"
            >
              {t.hero.cta_work}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
