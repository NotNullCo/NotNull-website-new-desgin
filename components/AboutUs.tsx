import React from 'react';
import { m } from 'framer-motion';
import useEntrance from './useEntrance';
import { Direct as Target, Eye } from 'iconsax-reactjs';
import { TRANSLATIONS } from '../data/translations';
import { Lang } from '../types';

interface AboutUsProps {
  lang: Lang;
}

const AboutUs: React.FC<AboutUsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const reveal = useEntrance();

  return (
    <section
      id="about-us"
      className="scroll-mt-24 py-24 bg-[#0a0a0e] relative overflow-hidden border-t border-[#d4af37]/10"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-4 text-[#d4af37] opacity-80 mb-5">
            <m.span
              {...reveal('musnad')}
              aria-hidden="true"
              className="font-musnad tracking-[0.35em] text-lg"
            >
              𐩬𐩥𐩡
            </m.span>
            <m.div
              {...reveal('lineX', 0, 0.08)}
              className="w-10 h-px bg-[#d4af37]/50"
            />
            <m.span
              {...reveal('subtext', 0, 0.1)}
              className={`text-sm uppercase tracking-wider font-bold ${isRtl ? 'font-reem' : 'font-english'}`}
            >
              {t.about.badge}
            </m.span>
          </div>

          <m.h2
            {...reveal('heading', 0, 0.12)}
            className={`text-3xl md:text-5xl font-bold mb-8 leading-tight text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.about.title}
          </m.h2>

          {/* Editorial Manifesto Box with Drawing Gold Accents */}
          <m.div
            {...reveal('manifesto', 0, 0.2)}
            className="relative p-8 md:p-10 rounded-2xl border border-[#d4af37]/15 bg-[#050507]/75 backdrop-blur-sm overflow-hidden"
          >
            <m.div
              {...reveal('lineX', 0, 0.35)}
              aria-hidden="true"
              className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent"
            />
            <p className="text-neutral-300 text-base md:text-lg leading-[1.9] font-normal">
              {t.about.desc}
            </p>
            <m.div
              {...reveal('lineX', 0, 0.42)}
              aria-hidden="true"
              className="absolute bottom-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent"
            />
          </m.div>
        </div>

        {/* Symmetrical Converging Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <m.div
            {...reveal(isRtl ? 'right' : 'left', 0, 0.1)}
            whileHover={{ y: -5 }}
            className="group relative p-8 md:p-9 rounded-2xl bg-[#101016] border border-[#d4af37]/15 hover:border-[#d4af37]/45 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_14px_40px_rgba(212,175,55,0.08)] overflow-hidden"
          >
            <m.div
              {...reveal('badge', 0, 0.24)}
              className="w-14 h-14 rounded-xl flex items-center justify-center bg-[#d4af37]/10 border border-[#d4af37]/25 mb-6 group-hover:bg-[#d4af37]/15 transition-colors"
            >
              <Target size={28} aria-hidden="true" className="text-[#d4af37]" />
            </m.div>
            <h3 className={`text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
              {t.about.mission_title}
            </h3>
            <p className="text-neutral-300 text-base leading-relaxed font-normal">
              {t.about.mission_desc}
            </p>
          </m.div>

          <m.div
            {...reveal(isRtl ? 'left' : 'right', 1, 0.1)}
            whileHover={{ y: -5 }}
            className="group relative p-8 md:p-9 rounded-2xl bg-[#101016] border border-[#d4af37]/15 hover:border-[#d4af37]/45 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_14px_40px_rgba(212,175,55,0.08)] overflow-hidden"
          >
            <m.div
              {...reveal('badge', 1, 0.24)}
              className="w-14 h-14 rounded-xl flex items-center justify-center bg-[#d4af37]/10 border border-[#d4af37]/25 mb-6 group-hover:bg-[#d4af37]/15 transition-colors"
            >
              <Eye size={28} aria-hidden="true" className="text-[#d4af37]" />
            </m.div>
            <h3 className={`text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
              {t.about.vision_title}
            </h3>
            <p className="text-neutral-300 text-base leading-relaxed font-normal">
              {t.about.vision_desc}
            </p>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
