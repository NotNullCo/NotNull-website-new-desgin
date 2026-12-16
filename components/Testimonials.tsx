import React, { useState } from 'react';
import { m } from 'framer-motion';
import useEntrance from './useEntrance';
import { TESTIMONIALS } from '../data/testimonials';
import { TRANSLATIONS } from '../data/translations';
import { Lang, TestimonialItem } from '../types';

interface TestimonialsProps {
  lang: Lang;
}

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  isRtl: boolean;
}

const TestimonialAvatar: React.FC<{ src?: string; name: string }> = ({ src, name }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!src || imgFailed) {
    const initial = name.trim().charAt(0).toUpperCase() || 'N';
    return (
      <div
        aria-hidden="true"
        className="w-12 h-12 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] font-bold text-base"
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setImgFailed(true)}
      className="w-12 h-12 rounded-full object-cover border border-[#d4af37]/30 relative z-10"
    />
  );
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, isRtl }) => {
  const name = isRtl ? testimonial.name_ar : testimonial.name_en;
  return (
    <div
      className="w-[84vw] max-w-[420px] flex-shrink-0 p-7 mx-3 bg-[#101016] border border-[#d4af37]/15 rounded-2xl transition-colors duration-300 hover:border-[#d4af37]/45 group relative overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div
        aria-hidden="true"
        className="absolute top-4 end-4 font-musnad text-5xl text-[#d4af37]/[0.07] select-none transition-transform group-hover:scale-110"
      >
        {testimonial.symbol}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <p className="text-neutral-200 text-base leading-relaxed mb-7 flex-1">
          &ldquo;{isRtl ? testimonial.text_ar : testimonial.text_en}&rdquo;
        </p>

        <div className="flex items-center gap-4 mt-auto">
          <TestimonialAvatar src={testimonial.avatar} name={name} />
          <div className="text-start">
            <h4
              className={`text-white font-bold text-base group-hover:text-[#d4af37] transition-colors ${
                isRtl ? 'font-reem' : 'font-serif-lux'
              }`}
            >
              {name}
            </h4>
            <p className="text-neutral-400 text-xs mt-0.5">
              {isRtl ? testimonial.role_ar : testimonial.role_en}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  if (TESTIMONIALS.length === 0) return null;

  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  const half = Math.ceil(TESTIMONIALS.length / 2);
  const row1Items = TESTIMONIALS.slice(0, half);
  const row2Items = TESTIMONIALS.slice(half);
  const row1Data = [...row1Items, ...row1Items];
  const row2Data = row2Items.length > 0 ? [...row2Items, ...row2Items] : [];

  return (
    <section id="testimonials" className="scroll-mt-24 py-24 bg-[#050507] overflow-hidden relative">
      <div className="container mx-auto px-6 mb-14 relative z-10">
        <m.div {...reveal('heading')} className="text-center">
          <div className="inline-flex items-center justify-center gap-4 text-[#d4af37] opacity-75 mb-4">
            <span aria-hidden="true" className="font-musnad tracking-[0.35em] text-lg">
              𐩦𐩠𐩱𐩵𐩱𐩩
            </span>
            <div className="w-10 h-px bg-[#d4af37]/40" />
            <span className={`uppercase text-sm font-bold ${isRtl ? 'font-reem' : 'font-english'}`}>
              {t.testimonials.badge}
            </span>
          </div>

          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
            {t.testimonials.title.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="gold-metallic">{t.testimonials.title.split(' ').slice(-2).join(' ')}</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto">{t.testimonials.desc}</p>
        </m.div>
      </div>

      <m.div {...reveal('marquee')} className="marquee-container relative mb-6 flex overflow-hidden" dir="ltr">
        <div
          className="marquee-track-left flex flex-nowrap w-max"
          style={{ '--marquee-duration': '42s' } as React.CSSProperties}
        >
          {row1Data.map((item, idx) => (
            <TestimonialCard key={`row1-${item.id}-${idx}`} testimonial={item} isRtl={isRtl} />
          ))}
        </div>
      </m.div>

      {row2Data.length > 0 && (
        <m.div {...reveal('marquee', 1)} className="marquee-container relative flex overflow-hidden" dir="ltr">
          <div
            className="marquee-track-right flex flex-nowrap w-max"
            style={{ '--marquee-duration': '48s' } as React.CSSProperties}
          >
            {row2Data.map((item, idx) => (
              <TestimonialCard key={`row2-${item.id}-${idx}`} testimonial={item} isRtl={isRtl} />
            ))}
          </div>
        </m.div>
      )}

      <div
        aria-hidden="true"
        className="motion-reduce:hidden absolute inset-y-0 left-0 w-12 sm:w-32 md:w-52 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-transparent z-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="motion-reduce:hidden absolute inset-y-0 right-0 w-12 sm:w-32 md:w-52 bg-gradient-to-l from-[#050507] via-[#050507]/85 to-transparent z-20 pointer-events-none"
      />
    </section>
  );
};

export default Testimonials;
