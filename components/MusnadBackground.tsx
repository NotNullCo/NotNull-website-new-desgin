import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

const MUSNAD_CHARS = [
  '𐩠', '𐩡', '𐩢', '𐩣', '𐩤', '𐩥', '𐩦', '𐩧', '𐩨', '𐩩',
  '𐩪', '𐩫', '𐩬', '𐩭', '𐩮', '𐩯', '𐩰', '𐩱', '𐩲', '𐩳',
];

const MusnadBackground: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        char: MUSNAD_CHARS[(i * 7 + 3) % MUSNAD_CHARS.length],
        left: `${((i * 19 + 5) % 94) + 3}%`,
        duration: `${18 + (i % 6) * 4}s`,
        size: `${20 + (i % 4) * 7}px`,
        delay: `${-((i * 3.1) % 20)}s`,
      })),
    []
  );

  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <span
          key={p.id}
          className="musnad-particle font-musnad select-none"
          style={{
            left: p.left,
            bottom: '-10%',
            fontSize: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
};

export default MusnadBackground;
