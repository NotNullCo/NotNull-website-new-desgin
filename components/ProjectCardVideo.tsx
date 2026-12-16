import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'iconsax-reactjs';
import { ENTRANCE_MARGIN } from './useEntrance';

interface ProjectCardVideoProps {
  src: string;
  poster: string;
  active: boolean;
  isRtl: boolean;
}

export default function ProjectCardVideo({
  src,
  poster,
  active,
  isRtl,
}: ProjectCardVideoProps) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const reduceMotion = useReducedMotion();
  const [stopped, setStopped] = useState(Boolean(reduceMotion));
  const [playing, setPlaying] = useState(false);

  const showPreview = active && visible;
  const canPause = playing && !stopped;
  const PreviewIcon = canPause ? Pause : Play;
  const label = canPause
    ? isRtl
      ? 'إيقاف معاينة الفيديو'
      : 'Pause video preview'
    : isRtl
    ? 'تشغيل معاينة الفيديو'
    : 'Play video preview';

  useEffect(() => {
    if (!showPreview) setPlaying(false);
  }, [showPreview]);

  return (
    <div ref={container} className="absolute inset-0 bg-[#050507]">
      {showPreview ? (
        <video
          ref={video}
          src={src}
          poster={poster}
          preload="metadata"
          className="h-full w-full object-contain"
          aria-hidden="true"
          autoPlay={!stopped && !reduceMotion}
          loop
          muted
          playsInline
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : (
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      )}

      {showPreview && (
        <button
          type="button"
          aria-label={label}
          className="absolute end-3 bottom-3 z-20 grid h-8 w-8 place-items-center rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-[#d4af37] hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
          onClick={(event) => {
            event.stopPropagation();
            const player = video.current;
            if (!player) return;
            if (canPause) {
              player.autoplay = false;
              setStopped(true);
              setPlaying(false);
              player.pause();
            } else {
              setStopped(false);
              void player.play().catch(() => setPlaying(false));
            }
          }}
        >
          <PreviewIcon size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
