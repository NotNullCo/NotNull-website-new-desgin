import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowLeft2, ArrowRight2, Pause, Play } from 'iconsax-reactjs';
import { ENTRANCE_MARGIN } from './useEntrance';

interface ProjectCardSlideshowProps {
  images: string[];
  title: string;
  isRtl: boolean;
  active: boolean;
}

const slideVariants: Variants = {
  enter: (direction: number) => ({ x: `${direction * 100}%` }),
  center: { x: '0%' },
  exit: (direction: number) => ({ x: `${direction * -100}%` }),
};

export function ProjectSlideImage({
  src,
  alt,
  direction,
  fit,
}: {
  src: string;
  alt: string;
  direction: number;
  fit: 'object-cover' | 'object-contain';
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
    );
  }

  return (
    <AnimatePresence initial={false} custom={direction}>
      <m.img
        key={src}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
    </AnimatePresence>
  );
}

export default function ProjectCardSlideshow({
  images,
  title,
  isRtl,
  active,
}: ProjectCardSlideshowProps) {
  const container = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(container, { once: true, margin: '240px' });
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const reduceMotion = useReducedMotion();
  const [{ index, step }, setSlide] = useState({ index: 0, step: 1 });
  const [paused, setPaused] = useState(false);
  const safeIndex = index % images.length;

  useEffect(() => {
    setSlide({ index: 0, step: 1 });
  }, [images]);

  useEffect(() => {
    if (!nearViewport) return;
    for (const src of images.slice(1)) {
      const image = new Image();
      image.decoding = 'async';
      image.src = src;
    }
  }, [images, nearViewport]);

  useEffect(() => {
    if (!active || paused || !visible || reduceMotion) return;
    const timer = window.setTimeout(
      () => setSlide({ index: (index + 1) % images.length, step: 1 }),
      3800
    );
    return () => window.clearTimeout(timer);
  }, [active, images.length, index, paused, reduceMotion, visible]);

  return (
    <div ref={container} className="absolute inset-0 overflow-hidden bg-[#050507]">
      <ProjectSlideImage
        src={images[safeIndex]}
        alt={title}
        direction={isRtl ? -step : step}
        fit="object-cover"
      />

      {/* Subtle Bottom Controls Bar (never covers phone mockup headers) */}
      <div
        className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 pointer-events-none"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Slide Progress Dots */}
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-sm px-2.5 py-1.5 border border-white/10"
        >
          {images.map((img, i) => (
            <span
              key={img}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === safeIndex ? 'w-5 bg-[#d4af37]' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Compact Controls */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/70 backdrop-blur-sm p-1 border border-white/10 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-200">
          {[-1, 1].map((delta) => {
            const Arrow = (delta === -1) !== isRtl ? ArrowLeft2 : ArrowRight2;
            const label =
              delta === -1
                ? isRtl
                  ? 'الصورة السابقة'
                  : 'Previous image'
                : isRtl
                ? 'الصورة التالية'
                : 'Next image';
            return (
              <button
                key={delta}
                type="button"
                aria-label={label}
                className="grid h-7 w-7 place-items-center rounded-full text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                onClick={(event) => {
                  event.stopPropagation();
                  setSlide((current) => ({
                    index: (current.index + delta + images.length) % images.length,
                    step: delta,
                  }));
                }}
              >
                <Arrow size={14} aria-hidden="true" />
              </button>
            );
          })}

          <button
            type="button"
            aria-label={
              paused
                ? isRtl
                  ? 'تشغيل العرض التلقائي'
                  : 'Play slideshow'
                : isRtl
                ? 'إيقاف العرض التلقائي'
                : 'Pause slideshow'
            }
            className="grid h-7 w-7 place-items-center rounded-full text-[#d4af37] hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
            onClick={(event) => {
              event.stopPropagation();
              setPaused((current) => !current);
            }}
          >
            {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
