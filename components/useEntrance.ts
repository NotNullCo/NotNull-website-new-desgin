import { useReducedMotion, type MotionProps } from 'framer-motion';

const offsets = {
  heading: { y: 18 },
  card: { y: 28, scale: 0.965 },
  step: { y: 22 },
  marquee: { y: 12, scale: 0.98 },
  left: { x: -24 },
  right: { x: 24 },
  lineX: { scaleX: 0 },
  lineY: { scaleY: 0 },
};

type Entrance = keyof typeof offsets;

export const ENTRANCE_MARGIN = '0px 0px -96px 0px';

export default function useEntrance() {
  const reduceMotion = useReducedMotion();

  return (style: Entrance, index = 0): MotionProps => {
    const offset = reduceMotion ? {} : offsets[style];
    const end = Object.fromEntries(Object.keys(offset).map(key => [key, key.startsWith('scale') ? 1 : 0]));

    return {
      initial: { opacity: 0.35, ...offset },
      whileInView: { opacity: 1, ...end },
      viewport: { once: true, margin: ENTRANCE_MARGIN },
      transition: {
        duration: reduceMotion ? 0.45 : 0.64,
        delay: Math.min(index, 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    };
  };
}
