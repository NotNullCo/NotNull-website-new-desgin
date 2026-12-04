import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Pause, Play } from 'iconsax-reactjs';
import { ENTRANCE_MARGIN } from './useEntrance';

interface ProjectCardVideoProps {
  src: string;
  poster: string;
  active: boolean;
  isRtl: boolean;
}

export default function ProjectCardVideo({ src, poster, active, isRtl }: ProjectCardVideoProps) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const [stopped, setStopped] = useState(false);
  const [playing, setPlaying] = useState(false);
  const showPreview = active && visible;
  const canPause = playing && !stopped;
  const PreviewIcon = canPause ? Pause : Play;
  const label = canPause
    ? (isRtl ? 'إيقاف معاينة الفيديو' : 'Pause video preview')
    : (isRtl ? 'تشغيل معاينة الفيديو' : 'Play video preview');

  useEffect(() => {
    if (!showPreview) setPlaying(false);
  }, [showPreview]);

  return (
    <div ref={container} className="absolute inset-0">
      {showPreview ? (
        <video
          ref={video}
          src={src}
          poster={poster}
          className="h-full w-full object-contain"
          aria-hidden="true"
          autoPlay={!stopped}
          loop
          muted
          playsInline
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : (
        <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
      )}
      {showPreview && (
        <button
          type="button"
          aria-label={label}
          className="absolute end-2 top-2 z-20 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white hover:bg-black focus-visible:outline focus-visible:outline-[#d4af37]"
          onClick={event => {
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
          <PreviewIcon size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
