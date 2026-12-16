import type { MotionProps } from 'framer-motion';

type PresetConfig = {
  from: Record<string, number>;
  to: Record<string, number>;
  duration: number;
  stagger: number;
  maxIndex?: number;
  ease?: [number, number, number, number];
  amount?: number | 'some';
};

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_SPRING: [number, number, number, number] = [0.34, 1.32, 0.64, 1];

const PRESETS = {
  musnad: {
    from: { y: -12, scale: 0.92 },
    to: { y: 0, scale: 1 },
    duration: 0.55,
    stagger: 0.06,
    ease: EASE_LUXURY,
    amount: 0.2,
  },
  heading: {
    from: { y: 26 },
    to: { y: 0 },
    duration: 0.68,
    stagger: 0.08,
    ease: EASE_LUXURY,
    amount: 0.18,
  },
  subtext: {
    from: { y: 18 },
    to: { y: 0 },
    duration: 0.6,
    stagger: 0.08,
    ease: EASE_LUXURY,
    amount: 0.18,
  },
  manifesto: {
    from: { y: 30, scale: 0.96 },
    to: { y: 0, scale: 1 },
    duration: 0.74,
    stagger: 0.08,
    ease: EASE_LUXURY,
    amount: 0.16,
  },
  card: {
    from: { y: 40, scale: 0.94 },
    to: { y: 0, scale: 1 },
    duration: 0.68,
    stagger: 0.09,
    maxIndex: 5,
    ease: EASE_LUXURY,
    amount: 0.14,
  },
  pill: {
    from: { y: 14, scale: 0.88 },
    to: { y: 0, scale: 1 },
    duration: 0.46,
    stagger: 0.05,
    maxIndex: 7,
    ease: EASE_SPRING,
    amount: 0.1,
  },
  node: {
    from: { y: 26, scale: 0.72 },
    to: { y: 0, scale: 1 },
    duration: 0.62,
    stagger: 0.13,
    maxIndex: 6,
    ease: EASE_SPRING,
    amount: 0.14,
  },
  badge: {
    from: { scale: 0.55, rotate: -14 },
    to: { scale: 1, rotate: 0 },
    duration: 0.52,
    stagger: 0.1,
    maxIndex: 6,
    ease: EASE_SPRING,
    amount: 0.15,
  },
  step: {
    from: { y: 22 },
    to: { y: 0 },
    duration: 0.58,
    stagger: 0.08,
    maxIndex: 5,
    ease: EASE_LUXURY,
    amount: 0.14,
  },
  marquee: {
    from: { y: 26, scale: 0.96 },
    to: { y: 0, scale: 1 },
    duration: 0.76,
    stagger: 0.08,
    ease: EASE_LUXURY,
    amount: 0.12,
  },
  left: {
    from: { x: -42, scale: 0.97 },
    to: { x: 0, scale: 1 },
    duration: 0.72,
    stagger: 0.1,
    maxIndex: 4,
    ease: EASE_LUXURY,
    amount: 0.14,
  },
  right: {
    from: { x: 42, scale: 0.97 },
    to: { x: 0, scale: 1 },
    duration: 0.72,
    stagger: 0.1,
    maxIndex: 4,
    ease: EASE_LUXURY,
    amount: 0.14,
  },
  lineX: {
    from: { scaleX: 0 },
    to: { scaleX: 1 },
    duration: 1.05,
    stagger: 0,
    ease: EASE_LUXURY,
    amount: 'some',
  },
  lineY: {
    from: { scaleY: 0 },
    to: { scaleY: 1 },
    duration: 1.05,
    stagger: 0,
    ease: EASE_LUXURY,
    amount: 'some',
  },
  footer: {
    from: { y: 20 },
    to: { y: 0 },
    duration: 0.62,
    stagger: 0.08,
    ease: EASE_LUXURY,
    amount: 0.1,
  },
} as const satisfies Record<string, PresetConfig>;

export type Entrance = keyof typeof PRESETS;

export const ENTRANCE_MARGIN = '0px 0px -72px 0px';

export default function useEntrance() {
  return (style: Entrance, index = 0, extraDelay = 0): MotionProps => {
    const preset: PresetConfig = PRESETS[style];
    const cappedIndex =
      preset.maxIndex !== undefined ? Math.min(index, preset.maxIndex) : index;

    return {
      initial: { opacity: 0, ...preset.from },
      whileInView: {
        opacity: 1,
        ...preset.to,
        transition: {
          duration: preset.duration,
          delay: cappedIndex * preset.stagger + extraDelay,
          ease: preset.ease ?? EASE_LUXURY,
        },
      },
      viewport: { once: true, amount: preset.amount ?? 0.14 },
      transition: { duration: 0.24, ease: EASE_LUXURY },
    };
  };
}
