import React from 'react';
import { m } from 'framer-motion';
import useEntrance from './useEntrance';
import Logo from './Logo';
import { TRANSLATIONS } from '../data/translations';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/site';
import { Lang } from '../types';

interface FooterProps {
  lang: Lang;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  return (
    <footer className="relative pt-14 pb-28 md:pb-20 bg-[#050507] border-t border-[#d4af37]/15 overflow-hidden">
      <m.div
        {...reveal('lineX')}
        aria-hidden="true"
        className="origin-center absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent"
      />
      <div className="container mx-auto px-6">
        <m.div
          {...reveal('footer', 0, 0.08)}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <a
            href="#home"
            aria-label={t.nav.homeLabel}
            className="flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
          >
            <Logo className="w-7 h-9" showText={true} textSize="text-lg" />
          </a>

          <div className="text-center">
            <p className="text-neutral-400 text-sm mb-2">
              &copy; {new Date().getFullYear()} {t.footer.copy}
            </p>
            <m.p
              {...reveal('musnad', 0, 0.16)}
              aria-hidden="true"
              className="text-[#d4af37]/45 text-xs font-musnad tracking-[0.35em]"
            >
              𐩬𐩥𐩩 · 𐩬𐩥𐩡
            </m.p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-[#d4af37] transition-colors font-medium"
            >
              {t.footer.whatsapp}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-neutral-300 hover:text-[#d4af37] transition-colors font-medium"
            >
              {t.footer.email}
            </a>
            <a
              href="#home"
              className={`text-[#d4af37] hover:text-[#f6e05e] transition-colors font-medium ${
                isRtl ? 'font-reem' : 'font-english'
              }`}
            >
              {t.footer.back_to_top}
            </a>
          </div>
        </m.div>
      </div>
    </footer>
  );
};

export default Footer;
