import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import useEntrance from './useEntrance';
import { FAQ_DATA } from '../data/faq';
import { TRANSLATIONS } from '../data/translations';
import { Add as Plus, Minus } from 'iconsax-reactjs';
import { Lang } from '../types';

interface FAQProps {
  lang: Lang;
}

const FAQ: React.FC<FAQProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-24 bg-[#050507] relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-14">
          <m.div
            {...reveal('musnad')}
            aria-hidden="true"
            className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55"
          >
            𐩩𐩪𐩱𐩥𐩡
          </m.div>
          <m.h2
            {...reveal('heading', 0, 0.08)}
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.faq.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gold-metallic">{t.faq.title.split(' ').slice(-1)}</span>
          </m.h2>
          <m.p
            {...reveal('subtext', 0, 0.16)}
            className="text-neutral-300 mt-5 text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
          >
            {t.faq.desc}
          </m.p>
          <m.div
            {...reveal('lineX', 0, 0.22)}
            aria-hidden="true"
            className="origin-center h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/45 to-transparent mx-auto mt-6"
          />
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${item.id}`;
            return (
              <m.div
                key={item.id}
                {...reveal(isRtl ? 'right' : 'left', index, 0.04)}
                className={`border bg-[#0d0d12] rounded-2xl overflow-hidden transition-[border-color,box-shadow] duration-300 ${
                  isOpen
                    ? 'border-[#d4af37]/45 shadow-[0_8px_28px_rgba(212,175,55,0.08)]'
                    : 'border-[#d4af37]/15 hover:border-[#d4af37]/30'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-start transition-colors hover:bg-[#d4af37]/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#d4af37]"
                >
                  <span className={`text-base sm:text-lg font-bold text-white leading-snug ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
                    {isRtl ? item.q_ar : item.q_en}
                  </span>
                  <m.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`ms-2 flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isOpen
                        ? 'btn-gold'
                        : 'bg-[#d4af37]/15 text-[#f6e05e] border border-[#d4af37]/45'
                    }`}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </m.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-6 text-neutral-300 text-sm sm:text-base leading-relaxed border-t border-white/[0.06] pt-4 text-start">
                        {isRtl ? item.a_ar : item.a_en}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
