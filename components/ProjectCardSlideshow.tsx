import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowLeft2, ArrowRight2 } from 'iconsax-reactjs';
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

export function ProjectSlideImage({ src, alt, direction, fit }: {
  src: string;
  alt: string;
  direction: number;
  fit: 'object-cover' | 'object-contain';
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full ${fit}`} />;
  }

  return (
    <AnimatePresence initial={false} custom={direction}>
      <motion.img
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
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        className={`absolute inset-0 h-full w-full ${fit}`}
      />
    </AnimatePresence>
  );
}

export default function ProjectCardSlideshow({ images, title, isRtl, active }: ProjectCardSlideshowProps) {
  const container = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(container, { once: true, margin: '240px' });
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const [{ index, step }, setSlide] = useState({ index: 0, step: 1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!nearViewport) return;
    for (const src of images.slice(1)) {
      const image = new Image();
      image.decoding = 'async';
      image.src = src;
    }
  }, [images, nearViewport]);

  useEffect(() => {
    if (!active || paused || !visible) return;
    const timer = window.setTimeout(() => setSlide({ index: (index + 1) % images.length, step: 1 }), 3500);
    return () => window.clearTimeout(timer);
  }, [active, images.length, index, paused, visible]);

  return (
    <div ref={container} className="absolute inset-0 overflow-hidden">
      <ProjectSlideImage src={images[index]} alt={title} direction={isRtl ? -step : step} fit="object-cover" />
      <div className="absolute inset-x-2 top-2 z-20 flex items-center justify-end gap-1" dir={isRtl ? 'rtl' : 'ltr'}>
        {[-1, 1].map(step => {
          const Arrow = (step === -1) !== isRtl ? ArrowLeft2 : ArrowRight2;
          const label = step === -1
            ? (isRtl ? 'الصورة السابقة' : 'Previous image')
            : (isRtl ? 'الصورة التالية' : 'Next image');
          return (
            <button
              key={step}
              type="button"
              aria-label={label}
              className="grid h-8 w-8 place-items-center rounded-full bg-black/75 text-white hover:bg-black focus-visible:outline focus-visible:outline-[#d4af37]"
              onClick={event => {
                event.stopPropagation();
                setSlide(current => ({ index: (current.index + step + images.length) % images.length, step }));
              }}
            >
              <Arrow size={14} aria-hidden="true" />
            </button>
          );
        })}
        <button
          type="button"
          className="rounded-full bg-black/75 px-2.5 py-1.5 text-xs text-white hover:bg-black focus-visible:outline focus-visible:outline-[#d4af37]"
          onClick={event => {
            event.stopPropagation();
            setPaused(current => !current);
          }}
        >
          {paused ? (isRtl ? 'تشغيل' : 'Play') : (isRtl ? 'إيقاف' : 'Pause')}
        </button>
      </div>
    </div>
  );
}
