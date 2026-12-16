import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import useEntrance from './useEntrance';
import Icon from './Icon';
import { SERVICES } from '../data/services';
import { TRANSLATIONS } from '../data/translations';
import { Lang, Service } from '../types';
import { ArrowDown2 as ChevronDown, ArrowUp2 as ChevronUp } from 'iconsax-reactjs';

interface ServicesProps {
  onServiceSelect?: (service: Service) => void;
  lang: Lang;
}

const INITIAL_SERVICES_COUNT = 6;

const Services: React.FC<ServicesProps> = ({ onServiceSelect, lang }) => {
  const [showAll, setShowAll] = useState(false);
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const reveal = useEntrance();

  const displayedServices = showAll ? SERVICES : SERVICES.slice(0, INITIAL_SERVICES_COUNT);
  const hasToggle = SERVICES.length > INITIAL_SERVICES_COUNT;

  return (
    <section id="services" className="scroll-mt-24 py-24 bg-[#050507] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <m.div
            {...reveal('musnad')}
            aria-hidden="true"
            className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55"
          >
            𐩭𐩵𐩣𐩱𐩩
          </m.div>
          <m.h2
            {...reveal('heading', 0, 0.08)}
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.services.title.split(' ')[0]}{' '}
            <span className="gold-metallic">{t.services.title.split(' ').slice(1).join(' ')}</span>
          </m.h2>
          <m.p
            {...reveal('subtext', 0, 0.16)}
            className="text-neutral-300 mt-5 text-base sm:text-lg font-normal max-w-xl mx-auto leading-relaxed"
          >
            {t.services.desc}
          </m.p>
          <m.div
            {...reveal('lineX', 0, 0.22)}
            aria-hidden="true"
            className="h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent mx-auto mt-6"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          <AnimatePresence initial={false}>
            {displayedServices.map((service, index) => (
              <m.div
                key={service.id}
                {...reveal('card', index % 3, Math.floor(index / 3) * 0.06)}
                whileHover={{ y: -6 }}
                exit={{ opacity: 0, y: 12 }}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => onServiceSelect?.(service)}
                  className="group relative flex flex-col w-full text-start p-8 sm:p-9 bg-[#0d0d12] border border-[#d4af37]/15 hover:border-[#d4af37]/50 transition-[border-color,box-shadow] duration-300 cursor-pointer overflow-hidden rounded-2xl hover:shadow-[0_14px_42px_rgba(212,175,55,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-0 end-0 w-24 h-24 bg-[#d4af37]/[0.06] rounded-es-full translate-x-6 -translate-y-6 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"
                  />

                  <div className="relative mb-7 w-14 h-14 rounded-xl flex items-center justify-center bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f6e05e] group-hover:bg-gradient-to-br group-hover:from-[#8c6210] group-hover:via-[#c6951d] group-hover:to-[#e5be49] group-hover:text-white group-hover:border-[#f6e05e]/70 group-hover:scale-105 transition-all duration-300">
                    <Icon name={service.icon} size={28} />
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-bold mb-3 text-white group-hover:text-[#d4af37] transition-colors ${
                      isRtl ? 'font-reem' : 'font-serif-lux'
                    }`}
                  >
                    {isRtl ? service.title_ar : service.title_en}
                  </h3>

                  <p className="text-neutral-300 leading-relaxed text-sm sm:text-base flex-1">
                    {isRtl ? service.desc_ar : service.desc_en}
                  </p>

                  <div className="mt-7 pt-4 border-t border-white/[0.06] w-full flex items-center justify-between text-[#d4af37] opacity-85 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-bold tracking-wider uppercase">{t.services.more}</span>
                    <span aria-hidden="true" className="font-musnad text-base transition-transform group-hover:scale-110">
                      𐩰
                    </span>
                  </div>
                </button>
              </m.div>
            ))}
          </AnimatePresence>
        </div>

        {hasToggle && (
          <m.div {...reveal('step', 0, 0.1)} className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-gold-outline group relative px-10 py-4 text-sm overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
            >
              <span className="relative z-10 flex items-center gap-3 font-bold tracking-wider uppercase">
                {showAll ? t.services.show_less : t.services.load_more}
                {showAll ? (
                  <ChevronUp size={18} aria-hidden="true" />
                ) : (
                  <ChevronDown size={18} aria-hidden="true" className="group-hover:translate-y-0.5 transition-transform" />
                )}
              </span>
            </button>
          </m.div>
        )}
      </div>
    </section>
  );
};

export default Services;
