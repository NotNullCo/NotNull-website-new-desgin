import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionEntranceProps {
  children: ReactNode;
  as?: 'section' | 'div';
  id?: string;
  className?: string;
  zoom?: boolean;
}

export default function SectionEntrance({ children, as = 'div', id, className, zoom }: SectionEntranceProps) {
  const reduceMotion = useReducedMotion();
  const Container = as === 'section' ? motion.section : motion.div;

  return (
    <Container
      id={id}
      className={className}
      initial={reduceMotion ? { opacity: 0.35 } : { opacity: 0.4, y: 24, scale: zoom ? 0.975 : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -140px 0px' }}
      transition={{ duration: reduceMotion ? 0.5 : 0.7, ease: 'easeOut' }}
    >
      {children}
    </Container>
  );
}
