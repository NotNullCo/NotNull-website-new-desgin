import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ENTRANCE_MARGIN } from './useEntrance';

interface ProjectCardVideoProps {
  src: string;
  poster: string;
  active: boolean;
}

export default function ProjectCardVideo({ src, poster, active }: ProjectCardVideoProps) {
  const container = useRef<HTMLDivElement>(null);
  const visible = useInView(container, { margin: ENTRANCE_MARGIN });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={container} className="absolute inset-0" aria-hidden="true">
      {active && visible && !reduceMotion ? (
        <video src={src} poster={poster} className="h-full w-full object-contain" autoPlay loop muted playsInline />
      ) : (
        <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
      )}
    </div>
  );
}
