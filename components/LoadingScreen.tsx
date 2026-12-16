import React, { useEffect, useLayoutEffect, useState, useId, useRef, useCallback } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Lang } from '../types';

interface LoadingScreenProps {
  lang: Lang;
  onMorphStart: () => void;
  onComplete: () => void;
}

interface MorphTarget {
  dx: number;
  dy: number;
  scale: number;
  inViewport: boolean;
  durationSec: number;
}

const CAPTIONS: Record<Lang, string[]> = {
  ar: [
    'جاري تهيئة الوجود الرقمي...',
    'استدعاء عراقة المسند...',
    'Not Null — القيمة تبدأ هنا',
  ],
  en: [
    'Initializing digital presence...',
    'Invoking Musnad heritage...',
    'Not Null — Value begins here',
  ],
};

const PERIMETER_GLYPHS = [
  { char: '𐩬', top: '16%', left: '14%', delay: 0.08 },
  { char: '𐩥', top: '22%', right: '15%', delay: 0.18 },
  { char: '𐩩', bottom: '22%', left: '16%', delay: 0.28 },
  { char: '𐩡', bottom: '18%', right: '14%', delay: 0.14 },
];

const TOTAL_DURATION_MS = 2500;
const BASE_EMBLEM_HEIGHT = 224; // Rendered high-res at 224px and scaled smoothly so morph stays vector-sharp
const INITIAL_EMBLEM_SCALE = 0.52; // ~116px visual height inside the orbital ring during loading
const EASE_MORPH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EMBLEM_STATIC_STYLE: React.CSSProperties = {
  height: BASE_EMBLEM_HEIGHT,
  willChange: 'transform, opacity',
  transformOrigin: 'center center',
};

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  lang,
  onMorphStart,
  onComplete,
}) => {
  const isRtl = lang === 'ar';
  const goldId = useId();
  const captions = CAPTIONS[lang];

  const emblemRef = useRef<HTMLDivElement>(null);
  const morphStartedRef = useRef(false);
  const completedRef = useRef(false);
  const morphRafRef = useRef<number>(0);

  const [captionIndex, setCaptionIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [morphTarget, setMorphTarget] = useState<MorphTarget | null>(null);

  const isMorphing = morphTarget !== null;

  useLayoutEffect(() => {
    const el = emblemRef.current;
    if (el) {
      el.style.transform = `translate3d(0px, 0px, 0) scale(${INITIAL_EMBLEM_SCALE})`;
      el.style.opacity = '1';
    }
  }, []);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (morphRafRef.current) {
      window.cancelAnimationFrame(morphRafRef.current);
      morphRafRef.current = 0;
    }
    onComplete();
  }, [onComplete]);

  const triggerMorph = useCallback(
    (fast = false) => {
      if (morphStartedRef.current) return;
      morphStartedRef.current = true;

      const durationSec = fast ? 0.55 : 0.85;
      const introEl = emblemRef.current;
      const heroSvg = document.querySelector<SVGSVGElement>('[data-hero-emblem]');

      let target: MorphTarget = {
        dx: 0,
        dy: -24,
        scale: 1.15,
        inViewport: false,
        durationSec,
      };

      if (introEl && heroSvg) {
        const introRect = introEl.getBoundingClientRect();
        const heroRect = heroSvg.getBoundingClientRect();
        const heroInViewport =
          heroRect.height > 0 &&
          heroRect.bottom > 0 &&
          heroRect.top < window.innerHeight;

        if (heroInViewport && introRect.height > 0) {
          const introCenterX = introRect.left + introRect.width / 2;
          const introCenterY = introRect.top + introRect.height / 2;
          const heroCenterX = heroRect.left + heroRect.width / 2;
          const heroCenterY = heroRect.top + heroRect.height / 2;

          target = {
            dx: heroCenterX - introCenterX,
            dy: heroCenterY - introCenterY,
            scale: heroRect.height / BASE_EMBLEM_HEIGHT,
            inViewport: true,
            durationSec,
          };
        }
      }

      setProgress(100);
      setCaptionIndex(captions.length - 1);
      setMorphTarget(target);
      onMorphStart();

      // Drive the shared-element glide & growth directly via 60fps requestAnimationFrame
      // so it is immune to CSS transition / WAAPI compositor stalls and ALWAYS reaches 100.0% target geometry before handoff.
      const morphDurationMs = Math.round(durationSec * 1000);
      const morphStart = performance.now();

      const stepMorph = (now: number) => {
        const el = emblemRef.current;
        if (!el) {
          finishOnce();
          return;
        }

        const t = Math.min(1, (now - morphStart) / morphDurationMs);
        // Silky luxury ease-out curve (fast launch, gentle precision landing)
        const ease = 1 - Math.pow(1 - t, 3.4);

        const curX = target.dx * ease;
        const curY = target.dy * ease;
        const curScale =
          INITIAL_EMBLEM_SCALE + (target.scale - INITIAL_EMBLEM_SCALE) * ease;

        el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;
        if (!target.inViewport) {
          el.style.opacity = (1 - ease).toFixed(3);
        }

        if (t < 1) {
          morphRafRef.current = window.requestAnimationFrame(stepMorph);
        } else {
          // Hold 1 paint frame at exact 100.0% arrival, then hand off seamlessly to Hero's emblem
          morphRafRef.current = window.requestAnimationFrame(finishOnce);
        }
      };

      morphRafRef.current = window.requestAnimationFrame(stepMorph);
    },
    [captions.length, finishOnce, onMorphStart]
  );

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    let holdTimer: number | undefined;

    const tick = (now: number) => {
      if (morphStartedRef.current) return;

      const elapsed = now - start;
      const linear = Math.min(1, elapsed / TOTAL_DURATION_MS);
      const eased = 1 - Math.pow(1 - linear, 1.55);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      const nextCaption = Math.min(
        captions.length - 1,
        Math.floor(linear * captions.length)
      );
      setCaptionIndex(nextCaption);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => triggerMorph(false), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (holdTimer !== undefined) window.clearTimeout(holdTimer);
      if (morphRafRef.current) {
        window.cancelAnimationFrame(morphRafRef.current);
      }
    };
  }, [captions.length, triggerMorph]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={isRtl ? 'جاري تحميل الموقع' : 'Loading website'}
      data-site-intro
      data-intro-phase={isMorphing ? 'morphing' : 'loading'}
      className={`fixed inset-0 z-[180] flex flex-col items-center justify-center overflow-hidden select-none ${
        isMorphing ? 'pointer-events-none' : ''
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Solid Obsidian Backdrop — dissolves cleanly during emblem handoff to reveal Hero */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isMorphing ? 0 : 1 }}
        transition={{
          duration: morphTarget ? morphTarget.durationSec * 0.68 : 0.45,
          ease: EASE_MORPH,
        }}
        className="absolute inset-0 bg-[#050507]"
      />

      {/* Ambient Radial Gold Aura */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 0.4, scale: 0.88 }}
        animate={
          isMorphing
            ? { opacity: 0, scale: 1.25 }
            : { opacity: [0.5, 0.9, 0.72], scale: [0.95, 1.08, 1] }
        }
        transition={{ duration: isMorphing ? 0.55 : 2.5, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.2)_0%,rgba(212,175,55,0.06)_42%,transparent_72%)] blur-2xl"
      />

      {/* Subtle Horizontal Horizon Light Beam */}
      <m.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isMorphing ? { scaleX: 1.25, opacity: 0 } : { scaleX: 1, opacity: 0.7 }}
        transition={{ duration: isMorphing ? 0.4 : 1.05, ease: EASE_MORPH }}
        className="pointer-events-none absolute h-px w-[min(86vw,820px)] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent"
      />

      {/* Ambient Perimeter Musnad Glyphs */}
      {PERIMETER_GLYPHS.map((g, i) => (
        <m.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0, y: 12 }}
          animate={
            isMorphing
              ? { opacity: 0, y: -14 }
              : { opacity: [0, 0.28, 0.18], y: [12, 0, -6] }
          }
          transition={{
            duration: isMorphing ? 0.35 : 2.4,
            delay: isMorphing ? 0 : g.delay,
            ease: 'easeOut',
          }}
          style={{ top: g.top, bottom: g.bottom, left: g.left, right: g.right }}
          className="pointer-events-none absolute font-musnad text-2xl sm:text-3xl text-[#d4af37]"
        >
          {g.char}
        </m.span>
      ))}

      {/* Center Stage */}
      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Orbital Ring + Shared-Element Metallic Gold Zig-Zag Emblem */}
        <div className="relative mb-8 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
          {/* Outer Rotating Geometric Gold Ring — expands and dissolves as emblem launches */}
          <m.svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.84, rotate: -35 }}
            animate={
              isMorphing
                ? { opacity: 0, scale: 1.42, rotate: 140 }
                : { opacity: 1, scale: 1, rotate: 95 }
            }
            transition={{
              duration: isMorphing ? 0.52 : 2.6,
              ease: EASE_MORPH,
            }}
            className="absolute inset-0 h-full w-full"
          >
            <circle
              cx="100"
              cy="100"
              r="93"
              fill="none"
              stroke="rgba(212,175,55,0.34)"
              strokeWidth="1.2"
              strokeDasharray="6 9"
            />
            <circle
              cx="100"
              cy="100"
              r="83"
              fill="none"
              stroke="rgba(212,175,55,0.22)"
              strokeWidth="1"
            />
            <circle
              cx="100"
              cy="100"
              r="93"
              fill="none"
              stroke="#f6e05e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="78 520"
              opacity="0.85"
            />
            <rect x="97" y="4" width="6" height="6" transform="rotate(45 100 7)" fill="#f6e05e" />
            <rect x="97" y="190" width="6" height="6" transform="rotate(45 100 193)" fill="#d4af37" />
          </m.svg>

          {/* Expanding Pulse Ring on Emblem Completion */}
          <m.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={
              isMorphing
                ? { opacity: 0, scale: 1.6 }
                : { opacity: [0, 0.55, 0], scale: [0.78, 1.32] }
            }
            transition={{
              delay: isMorphing ? 0 : 1.0,
              duration: isMorphing ? 0.45 : 1.0,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute h-36 w-36 rounded-full border border-[#d4af37]/60"
          />

          {/* Shared-Element Zig-Zag Emblem — driven smoothly via 60fps rAF straight into Hero's exact emblem geometry */}
          <div
            ref={emblemRef}
            data-intro-emblem
            style={EMBLEM_STATIC_STYLE}
            className="relative z-20 flex items-center justify-center gold-glow"
          >
            <svg
              viewBox="0 0 160 280"
              aria-hidden="true"
              className="h-full w-auto"
            >
              <defs>
                <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#b8860b" />
                  <stop offset="25%" stopColor="#f6e05e" />
                  <stop offset="50%" stopColor="#d4af37" />
                  <stop offset="75%" stopColor="#f6e05e" />
                  <stop offset="100%" stopColor="#b8860b" />
                </linearGradient>
              </defs>

              {/* Subtle ghost track behind the golden stroke — fades away during morph for exact pixel match */}
              <m.path
                d="M 115,20 L 45,90 L 115,160 L 45,230"
                fill="none"
                stroke="rgba(212,175,55,0.16)"
                strokeWidth="24"
                strokeLinecap="butt"
                strokeLinejoin="miter"
                initial={{ opacity: 1 }}
                animate={{ opacity: isMorphing ? 0 : 1 }}
                transition={{ duration: 0.25 }}
              />

              {/* Animated drawing golden stroke */}
              <m.path
                d="M 115,20 L 45,90 L 115,160 L 45,230"
                fill="none"
                stroke={`url(#${goldId})`}
                strokeWidth="24"
                strokeLinecap="butt"
                strokeLinejoin="miter"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: isMorphing ? 0.15 : 1.0,
                  ease: [0.45, 0, 0.2, 1],
                }}
              />

              {/* Bottom Diamond Spark */}
              <m.rect
                x="71"
                y="252"
                width="18"
                height="18"
                transform="rotate(45 80 261)"
                fill={`url(#${goldId})`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: isMorphing ? 0 : 0.88,
                  duration: isMorphing ? 0.12 : 0.35,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                style={{ transformOrigin: '80px 261px' }}
              />
            </svg>
          </div>
        </div>

        {/* Intro Chrome (Wordmark + Captions + Progress) — dissolves gently as emblem morphs */}
        <m.div
          animate={isMorphing ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE_MORPH }}
          className="flex flex-col items-center"
        >
          {/* Brand Wordmark */}
          <m.div
            dir="ltr"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_MORPH }}
            className="mb-3 text-center"
          >
            <span className="inline-block font-serif-lux text-3xl sm:text-4xl font-bold uppercase tracking-[0.26em] gold-metallic">
              Not Null
            </span>
          </m.div>

          {/* Rotating Kinetic Captions */}
          <div className="relative h-8 w-[min(88vw,380px)] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <m.p
                key={`${lang}-${captionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className={`text-sm sm:text-base text-[#f0d57a] tracking-wide text-center ${
                  isRtl ? 'font-reem' : 'font-english font-medium'
                }`}
              >
                {captions[captionIndex]}
              </m.p>
            </AnimatePresence>
          </div>

          {/* Precision Gold Progress Track + Monospace Percentage */}
          <div className="mt-6 w-[min(78vw,300px)]" dir="ltr">
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/[0.12]">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#f6e05e] shadow-[0_0_14px_rgba(212,175,55,0.85)]"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono tracking-[0.2em] text-neutral-400">
              <span className="font-musnad text-[#d4af37]/75 text-xs">𐩬𐩥𐩡</span>
              <span className="tabular-nums text-[#f0d57a] font-semibold">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </m.div>
      </div>
    </div>
  );
};

export default LoadingScreen;
