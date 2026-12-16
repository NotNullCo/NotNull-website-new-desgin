import React, { useState, useEffect, useMemo } from 'react';
import { HamburgerMenu as Menu, CloseCircle as X, LanguageSquare as Languages, MessageText } from 'iconsax-reactjs';
import { m, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl } from '../data/site';
import { Lang } from '../types';

interface HeaderProps {
  lang: Lang;
  toggleLanguage: () => void;
  showTeamSection: boolean;
}

const Header: React.FC<HeaderProps> = ({ lang, toggleLanguage, showTeamSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const navLinks = useMemo(
    () => [
      { id: 'home', name: t.nav.home, href: '#home' },
      { id: 'about-us', name: t.nav.about, href: '#about-us' },
      { id: 'services', name: t.nav.services, href: '#services' },
      { id: 'projects', name: t.nav.projects, href: '#projects' },
      ...(showTeamSection ? [{ id: 'team', name: t.nav.team, href: '#team' }] : []),
      { id: 'faq', name: t.nav.faq, href: '#faq' },
      { id: 'contact', name: t.nav.contact, href: '#contact' },
    ],
    [t.nav, showTeamSection]
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navLinks]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050507]/90 py-3 border-b border-[#d4af37]/15 backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-black/75 to-transparent py-5'
      }`}
    >
      <nav aria-label={isRtl ? 'التنقل الرئيسي' : 'Main navigation'} className="container mx-auto px-6 flex items-center justify-between gap-6">
        {/* Brand Logo (Right in RTL, Left in LTR automatically via dir) */}
        <a
          href="#home"
          aria-label={t.nav.homeLabel}
          className="flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
        >
          <Logo className="w-8 h-10" showText={isScrolled} textSize="text-base sm:text-lg" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-[14px] font-medium transition-colors duration-300 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37] ${
                    isRtl ? 'font-reem tracking-wide' : 'font-english uppercase tracking-[0.14em] text-[13px]'
                  } ${isActive ? 'text-[#d4af37]' : 'text-neutral-300 hover:text-[#d4af37]'}`}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#d4af37] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.switchLangLabel}
            className="btn-gold-outline flex items-center gap-2 px-3.5 py-1.5 rounded-full group ms-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6e05e]"
          >
            <Languages size={17} aria-hidden="true" className="group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-bold tracking-widest uppercase">{lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.nav.switchLangLabel}
            className="btn-gold-outline px-3 py-1.5 rounded-full text-xs font-bold tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6e05e]"
          >
            {lang === 'ar' ? 'EN' : 'AR'}
          </button>

          <button
            type="button"
            aria-label={
              isMobileMenuOpen
                ? isRtl
                  ? 'إغلاق قائمة التنقّل'
                  : 'Close navigation menu'
                : isRtl
                ? 'فتح قائمة التنقّل'
                : 'Open navigation menu'
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls={isMobileMenuOpen ? 'mobile-navigation' : undefined}
            className="p-2 rounded-xl text-[#d4af37] border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-100%)] bg-[#050507]/98 backdrop-blur-xl border-t border-[#d4af37]/15 px-6 py-10 flex flex-col justify-between overflow-y-auto z-50"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`py-2 text-2xl text-center rounded-xl transition-colors ${
                      isRtl ? 'font-reem' : 'font-serif-lux tracking-wide'
                    } ${
                      isActive
                        ? 'text-[#d4af37] bg-[#d4af37]/10'
                        : 'text-white hover:text-[#d4af37]'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            <div className="pt-8 border-t border-white/10">
              <a
                href={buildWhatsAppUrl(
                  isRtl ? 'مرحبًا، أرغب في استشارة حول مشروع برمجي.' : 'Hi, I would like a consultation about a software project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-gold w-full py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-3"
              >
                <MessageText size={20} aria-hidden="true" />
                <span>{t.floating.label}</span>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
