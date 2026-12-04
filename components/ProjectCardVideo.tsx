import { useRef, useState } from 'react';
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
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const [stopped, setStopped] = useState(false);
  const PreviewIcon = stopped ? Play : Pause;
  const label = stopped
    ? (isRtl ? 'تشغيل معاينة الفيديو' : 'Play video preview')
    : (isRtl ? 'إيقاف معاينة الفيديو' : 'Stop video preview');

  return (
    <div ref={container} className="absolute inset-0">
      {active && visible && !stopped ? (
        <video src={src} poster={poster} className="h-full w-full object-contain" aria-hidden="true" autoPlay loop muted playsInline />
      ) : (
        <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
      )}
      {active && visible && (
        <button
          type="button"
          aria-label={label}
          className="absolute end-2 top-2 z-20 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white hover:bg-black focus-visible:outline focus-visible:outline-[#d4af37]"
          onClick={event => {
            event.stopPropagation();
            setStopped(value => !value);
          }}
        >
          <PreviewIcon size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
