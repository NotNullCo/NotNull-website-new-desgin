import React, { useRef } from 'react';
import { m, useInView } from 'framer-motion';
import useEntrance from './useEntrance';
import Icon from './Icon';
import { PROCESS_STEPS } from '../data/process';
import { TRANSLATIONS } from '../data/translations';
import { Lang } from '../types';

interface ProcessProps {
  lang: Lang;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_SPRING: [number, number, number, number] = [0.34, 1.45, 0.64, 1];

// Step-to-arrow-to-next-step sequential relay cadence (seconds)
const STEP_INTERVAL = 0.5;

const Process: React.FC<ProcessProps> = ({ lang }) => {
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  const chainRef = useRef<HTMLDivElement>(null);
  const chainInView = useInView(chainRef, { once: true, amount: 0.18 });

  return (
    <section
      id="process"
      className="scroll-mt-24 py-24 bg-[#0a0a0e] relative overflow-hidden border-t border-[#d4af37]/10"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <m.div
            {...reveal('musnad')}
            aria-hidden="true"
            className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55"
          >
            𐩭𐩷𐩥𐩱𐩩
          </m.div>
          <m.h2
            {...reveal('heading', 0, 0.08)}
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.process.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gold-metallic">{t.process.title.split(' ').slice(-1)}</span>
          </m.h2>
          <m.p
            {...reveal('subtext', 0, 0.16)}
            className="text-neutral-300 mt-5 text-base sm:text-lg font-normal max-w-xl mx-auto leading-relaxed"
          >
            {t.process.desc}
          </m.p>
          <m.div
            {...reveal('lineX', 0, 0.22)}
            aria-hidden="true"
            className="origin-center h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/45 to-transparent mx-auto mt-6"
          />
        </div>

        {/* Sequential Relay Chain: Icon 1 -> Arrow 1->2 -> Icon 2 -> Arrow 2->3 -> ... -> Icon 5 */}
        <div ref={chainRef} className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative z-10">
            {PROCESS_STEPS.map((step, index) => {
              const hasNext = index < PROCESS_STEPS.length - 1;
              const nodeDelay = 0.08 + index * STEP_INTERVAL;
              const arrowDelay = nodeDelay + 0.22;

              return (
                <div
                  key={step.id}
                  data-process-step={index + 1}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Desktop Directional Arrow emanating from Icon i -> Icon i+1 */}
                  {hasNext && (
                    <div
                      aria-hidden="true"
                      data-process-arrow={index + 1}
                      className="hidden lg:flex items-center absolute top-[40px] -translate-y-1/2 start-[calc(50%+48px)] w-[calc(100%-80px)] z-0 pointer-events-none"
                    >
                      {/* Origin Node Spark at the Icon Edge */}
                      <m.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={chainInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        transition={{ delay: arrowDelay, duration: 0.2, ease: EASE_SPRING }}
                        className="w-1.5 h-1.5 rounded-full bg-[#f6e05e] shadow-[0_0_8px_rgba(246,224,94,0.9)] flex-shrink-0"
                      />

                      {/* Drawing Golden Shaft + Ambient Traveling Pulse */}
                      <div className="relative flex-1 h-[2px] overflow-hidden">
                        <m.div
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={chainInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                          transition={{ delay: arrowDelay + 0.04, duration: 0.32, ease: EASE_LUXURY }}
                          style={{ originX: isRtl ? 1 : 0 }}
                          className="w-full h-full bg-gradient-to-r from-[#d4af37]/65 via-[#f6e05e] to-[#d4af37]/65 shadow-[0_0_10px_rgba(212,175,55,0.55)]"
                        />
                        {chainInView && (
                          <m.span
                            initial={{ x: isRtl ? '100%' : '-100%' }}
                            animate={{ x: isRtl ? '-100%' : '100%' }}
                            transition={{
                              delay: arrowDelay + 0.45,
                              duration: 1.25,
                              repeat: Infinity,
                              repeatDelay: 2.6,
                              ease: 'easeInOut',
                            }}
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <span className="h-full w-10 bg-gradient-to-r from-transparent via-[#fff7cc] to-transparent" />
                          </m.span>
                        )}
                      </div>

                      {/* Crisp Directional Arrowhead pointing into the Next Icon (explicit path so Framer transform never overrides rotation) */}
                      <m.svg
                        viewBox="0 0 12 12"
                        initial={{ opacity: 0, scale: 0.4, x: isRtl ? 6 : -6 }}
                        animate={
                          chainInView
                            ? { opacity: 1, scale: 1, x: 0 }
                            : { opacity: 0, scale: 0.4, x: isRtl ? 6 : -6 }
                        }
                        transition={{ delay: arrowDelay + 0.28, duration: 0.22, ease: EASE_SPRING }}
                        className="w-3.5 h-3.5 text-[#f6e05e] flex-shrink-0 drop-shadow-[0_0_6px_rgba(246,224,94,0.7)] -ms-0.5"
                      >
                        <path
                          d={isRtl ? 'M10 2 L2 6 L10 10 L7.8 6 Z' : 'M2 2 L10 6 L2 10 L4.2 6 Z'}
                          fill="currentColor"
                        />
                      </m.svg>
                    </div>
                  )}

                  {/* Step Icon Circle + Ignition Ring + Musnad Seal */}
                  <m.div
                    initial={{ opacity: 0, scale: 0.55, y: 18 }}
                    animate={
                      chainInView
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.55, y: 18 }
                    }
                    transition={{ delay: nodeDelay, duration: 0.42, ease: EASE_SPRING }}
                    className="relative mb-6"
                  >
                    {/* Golden Ignition Ripple on Step Arrival */}
                    <m.span
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        chainInView
                          ? { opacity: [0, 0.7, 0], scale: [0.88, 1.42] }
                          : { opacity: 0, scale: 0.8 }
                      }
                      transition={{ delay: nodeDelay + 0.08, duration: 0.65, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#f6e05e]/70"
                    />

                    <div className="w-20 h-20 rounded-full border border-[#d4af37]/30 flex items-center justify-center bg-[#050507] group-hover:border-[#d4af37] group-hover:shadow-[0_0_28px_rgba(212,175,55,0.3)] transition-all duration-300 relative z-10">
                      <span className="text-[#d4af37] group-hover:scale-110 transition-transform">
                        <Icon name={step.icon} size={30} />
                      </span>
                    </div>

                    <m.div
                      initial={{ opacity: 0, scale: 0.4, rotate: -18 }}
                      animate={
                        chainInView
                          ? { opacity: 1, scale: 1, rotate: 0 }
                          : { opacity: 0, scale: 0.4, rotate: -18 }
                      }
                      transition={{ delay: nodeDelay + 0.14, duration: 0.36, ease: EASE_SPRING }}
                      aria-hidden="true"
                      className="absolute -top-2 -end-2 w-9 h-9 bg-[#101016] rounded-full flex items-center justify-center font-musnad text-[#d4af37] text-lg border border-[#d4af37]/40 z-20 shadow-[0_0_12px_rgba(212,175,55,0.22)]"
                    >
                      {step.musnad}
                    </m.div>
                  </m.div>

                  {/* Step Title & Description */}
                  <m.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={chainInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                    transition={{ delay: nodeDelay + 0.14, duration: 0.42, ease: EASE_LUXURY }}
                  >
                    <h3
                      className={`text-xl font-bold mb-2.5 text-white group-hover:text-[#d4af37] transition-colors ${
                        isRtl ? 'font-reem' : 'font-serif-lux'
                      }`}
                    >
                      {isRtl ? step.title_ar : step.title_en}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed px-3">
                      {isRtl ? step.desc_ar : step.desc_en}
                    </p>
                  </m.div>

                  {/* Mobile Downward Directional Arrow between Steps */}
                  {hasNext && (
                    <div
                      aria-hidden="true"
                      className="md:hidden flex flex-col items-center mt-6"
                    >
                      <m.div
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={chainInView ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
                        transition={{ delay: arrowDelay, duration: 0.3, ease: EASE_LUXURY }}
                        style={{ originY: 0 }}
                        className="w-[2px] h-8 bg-gradient-to-b from-[#d4af37]/60 to-[#f6e05e]"
                      />
                      <m.svg
                        viewBox="0 0 12 12"
                        initial={{ opacity: 0, y: -4, scale: 0.5 }}
                        animate={
                          chainInView
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0, y: -4, scale: 0.5 }
                        }
                        transition={{ delay: arrowDelay + 0.24, duration: 0.2, ease: EASE_SPRING }}
                        className="w-3.5 h-3.5 text-[#f6e05e] -mt-1"
                      >
                        <path d="M2 2 L6 10 L10 2 L6 4.2 Z" fill="currentColor" />
                      </m.svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
