import React from 'react';
import { m } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  TickCircle as CheckCircle2,
  MagicStar as Star,
  MessageText,
  Send2,
} from 'iconsax-reactjs';
import Icon from './Icon';
import { useModalBehavior } from './useModalBehavior';
import { TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl } from '../data/site';
import { Lang, Service } from '../types';

interface ServiceDetailsProps {
  service: Service;
  onBack: () => void;
  onRequestViaForm: (service: Service) => void;
  lang: Lang;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({
  service,
  onBack,
  onRequestViaForm,
  lang,
}) => {
  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const dialogRef = useModalBehavior(onBack);

  const serviceTitle = isRtl ? service.title_ar : service.title_en;
  const whatsappUrl = buildWhatsAppUrl(
    isRtl
      ? `مرحبًا، أرغب في الاستفسار عن خدمة: ${service.title_ar}`
      : `Hi, I would like to inquire about your service: ${service.title_en}`
  );

  return (
    <m.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-details-title"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="fixed inset-0 z-[150] bg-[#050507] overflow-y-auto outline-none"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="sticky top-0 z-20 bg-[#050507]/90 backdrop-blur-xl border-b border-[#d4af37]/15 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2.5 text-[#d4af37] hover:text-white transition-colors group rounded-lg px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
          >
            <BackIcon
              size={20}
              aria-hidden="true"
              className={`${isRtl ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'} transition-transform`}
            />
            <span className="font-bold text-sm sm:text-base">{t.services.modal_back}</span>
          </button>
          <span dir="ltr" className="font-serif-lux font-bold gold-metallic text-lg uppercase tracking-[0.18em]">
            Not Null
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 sm:py-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-10 md:gap-12 mb-14">
            <div className="w-full md:w-1/3 flex flex-col items-center text-center">
              <div className="relative mb-6 w-32 h-32 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border-2 border-[#d4af37]/25 rotate-45 rounded-2xl animate-spin-slow"
                />
                <div className="relative z-10 text-[#d4af37]">
                  <Icon name={service.icon} size={52} />
                </div>
              </div>
              <h1
                id="service-details-title"
                className={`text-3xl sm:text-4xl font-bold text-white mb-2 leading-snug ${
                  isRtl ? 'font-reem' : 'font-serif-lux'
                }`}
              >
                {serviceTitle}
              </h1>
              <div className="h-1 w-20 rounded-full bg-[#d4af37] mx-auto mt-3" />
            </div>

            <div className="w-full md:w-2/3 space-y-6">
              <p className="text-xl sm:text-2xl text-neutral-200 font-normal leading-relaxed">
                {isRtl ? service.details_ar : service.details_en}
              </p>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#0d0d12] border border-[#d4af37]/15 border-s-4 border-s-[#d4af37]">
                <h2 className="text-white font-bold mb-2.5 flex items-center gap-2 text-base sm:text-lg">
                  <Star className="text-[#d4af37]" size={19} aria-hidden="true" />
                  <span>{t.services.why_us}</span>
                </h2>
                <p className="text-neutral-300 text-base leading-relaxed">
                  {isRtl ? service.whyUs_ar : service.whyUs_en}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-14">
            <h2 className="text-xl sm:text-2xl font-bold text-[#d4af37] border-s-4 ps-4 border-[#d4af37] mb-6">
              {t.services.features_heading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(isRtl ? service.features_ar : service.features_en).map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-[#0d0d12] border border-[#d4af37]/15 hover:border-[#d4af37]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#d4af37]/15 text-[#f6e05e] group-hover:bg-gradient-to-br group-hover:from-[#8c6210] group-hover:to-[#e5be49] group-hover:text-white transition-all">
                    <CheckCircle2 size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-white font-bold text-base sm:text-lg">{feature}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Service Conversion CTA */}
          <div className="p-7 sm:p-10 rounded-2xl bg-gradient-to-br from-[#12110b] to-[#0a0a0e] border border-[#d4af37]/30 text-center">
            <h2 className={`text-2xl sm:text-3xl font-bold text-white mb-3 ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
              {t.services.cta_heading}
            </h2>
            <p className="text-neutral-300 max-w-xl mx-auto mb-7 text-sm sm:text-base leading-relaxed">
              {t.services.cta_desc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
              >
                <MessageText size={20} aria-hidden="true" />
                <span>{t.services.cta_whatsapp}</span>
              </a>
              <button
                type="button"
                onClick={() => onRequestViaForm(service)}
                className="btn-gold-outline w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
              >
                <Send2 size={18} aria-hidden="true" />
                <span>{t.services.cta_form}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </m.div>
  );
};

export default ServiceDetails;
