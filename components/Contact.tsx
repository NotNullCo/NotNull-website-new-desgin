import React, { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import useEntrance from './useEntrance';
import {
  Message as Mail,
  Call as Phone,
  Send2 as Send,
  Clock,
  MessageText as MessageCircle,
  TickCircle,
} from 'iconsax-reactjs';
import { TRANSLATIONS } from '../data/translations';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/site';
import { Lang } from '../types';

interface ContactProps {
  lang: Lang;
  preselectedServiceSlug?: string;
}

const Contact: React.FC<ContactProps> = ({ lang, preselectedServiceSlug }) => {
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(preselectedServiceSlug || '');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success_wa' | 'success_api' | 'error'>('idle');

  useEffect(() => {
    if (preselectedServiceSlug) {
      setSelectedService(preselectedServiceSlug);
    }
  }, [preselectedServiceSlug]);

  const selectedServiceLabel = (() => {
    const found = SERVICES.find((s) => s.slug === selectedService);
    if (!found) return '';
    return isRtl ? found.title_ar : found.title_en;
  })();

  const buildInquiryMessage = () => {
    const lines = isRtl
      ? [
          'مرحبًا فريق Not Null،',
          `الاسم: ${name.trim()}`,
          `البريد الإلكتروني: ${email.trim()}`,
          ...(selectedServiceLabel ? [`الخدمة المطلوبة: ${selectedServiceLabel}`] : []),
          `تفاصيل المشروع:\n${message.trim()}`,
        ]
      : [
          'Hello Not Null Team,',
          `Name: ${name.trim()}`,
          `Email: ${email.trim()}`,
          ...(selectedServiceLabel ? [`Service: ${selectedServiceLabel}`] : []),
          `Project Details:\n${message.trim()}`,
        ];
    return lines.join('\n');
  };

  const buildEncodedMailto = () => {
    const subject = selectedServiceLabel
      ? `Project Inquiry (${selectedServiceLabel}) - ${name.trim() || 'Website Visitor'}`
      : `Project Inquiry - ${name.trim() || 'Website Visitor'}`;
    const body = buildInquiryMessage();
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (SITE_CONFIG.contactFormEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            service: selectedServiceLabel || 'General Inquiry',
            message: message.trim(),
            lang,
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('success_api');
        setName('');
        setEmail('');
        setSelectedService('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Default reliable instant channel: pre-filled WhatsApp inquiry
    const url = buildWhatsAppUrl(buildInquiryMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('success_wa');
  };

  const handleEmailFallback = () => {
    if (!name.trim() && !message.trim()) {
      window.location.href = `mailto:${SITE_CONFIG.contactEmail}`;
      return;
    }
    window.location.href = buildEncodedMailto();
  };

  const hasApiEndpoint = Boolean(SITE_CONFIG.contactFormEndpoint);

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-24 bg-[#0a0a0e] relative overflow-hidden border-t border-[#d4af37]/10"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-4 text-[#d4af37] opacity-75">
            <m.span
              {...reveal('musnad')}
              aria-hidden="true"
              className="font-musnad tracking-[0.35em] text-lg inline-block"
            >
              𐩩𐩥𐩱𐩮𐩡
            </m.span>
            <m.div
              {...reveal('lineX', 0, 0.08)}
              aria-hidden="true"
              className="w-10 h-px bg-[#d4af37]/45 origin-center"
            />
            <m.span
              {...reveal('subtext', 0, 0.1)}
              className={`uppercase text-sm font-bold inline-block ${isRtl ? 'font-reem' : 'font-english'}`}
            >
              {t.contact.badge}
            </m.span>
          </div>
          <m.h2
            {...reveal('heading', 0, 0.12)}
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mt-5 text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.contact.title.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="gold-metallic">{t.contact.title.split(' ').slice(-2).join(' ')}</span>
          </m.h2>
          <m.p
            {...reveal('subtext', 0, 0.18)}
            className="text-neutral-300 mt-4 text-base max-w-xl mx-auto"
          >
            {t.contact.desc}
          </m.p>
          <m.div
            {...reveal('lineX', 0, 0.24)}
            aria-hidden="true"
            className="origin-center h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/45 to-transparent mx-auto mt-6"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start text-start max-w-6xl mx-auto">
          {/* Contact Information Cards (individually staggered cascade) */}
          <div className="lg:w-5/12 space-y-5 w-full">
            <m.div
              {...reveal(isRtl ? 'right' : 'left', 0, 0.06)}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#101016] border border-[#d4af37]/15"
            >
              <m.div
                {...reveal('badge', 0, 0.14)}
                className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#d4af37]/10 border border-[#d4af37]/25 text-[#d4af37]"
              >
                <Clock size={22} aria-hidden="true" />
              </m.div>
              <div className="pt-0.5">
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">{t.contact.hours}</h3>
                <p className="text-neutral-300 text-sm sm:text-base">{t.contact.hours_val}</p>
              </div>
            </m.div>

            <m.a
              {...reveal(isRtl ? 'right' : 'left', 1, 0.06)}
              whileHover={{ x: isRtl ? -4 : 4, transition: { duration: 0.22 } }}
              href={SITE_CONFIG.phoneHref}
              className="group flex items-start gap-4 p-5 rounded-2xl bg-[#101016] border border-[#d4af37]/15 hover:border-[#d4af37]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
            >
              <m.div
                {...reveal('badge', 1, 0.14)}
                className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f6e05e] group-hover:bg-gradient-to-br group-hover:from-[#8c6210] group-hover:via-[#c6951d] group-hover:to-[#e5be49] group-hover:text-white group-hover:border-[#f6e05e]/70 transition-all"
              >
                <Phone size={22} aria-hidden="true" />
              </m.div>
              <div className="pt-0.5">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors mb-1">
                  {t.contact.phone}
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base font-medium" dir="ltr">
                  {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </m.a>

            <m.a
              {...reveal(isRtl ? 'right' : 'left', 2, 0.06)}
              whileHover={{ x: isRtl ? -4 : 4, transition: { duration: 0.22 } }}
              href={buildWhatsAppUrl(
                isRtl ? 'مرحبًا، أحتاج مساعدة أو استشارة تقنية.' : 'Hi, I need a technical consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 rounded-2xl bg-[#101016] border border-[#d4af37]/15 hover:border-[#d4af37]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
            >
              <m.div
                {...reveal('badge', 2, 0.14)}
                className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f6e05e] group-hover:bg-gradient-to-br group-hover:from-[#8c6210] group-hover:via-[#c6951d] group-hover:to-[#e5be49] group-hover:text-white group-hover:border-[#f6e05e]/70 transition-all"
              >
                <MessageCircle size={22} aria-hidden="true" />
              </m.div>
              <div className="pt-0.5">
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors mb-1">
                  {t.contact.support}
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base">{t.contact.support_val}</p>
              </div>
            </m.a>
          </div>

          {/* Contact Form */}
          <m.div
            {...reveal(isRtl ? 'left' : 'right', 1, 0.1)}
            className="relative overflow-hidden lg:w-7/12 w-full bg-[#101016] p-6 sm:p-9 rounded-2xl border border-[#d4af37]/20"
          >
            <m.div
              {...reveal('lineX', 0, 0.26)}
              aria-hidden="true"
              className="origin-center absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/55 to-transparent"
            />
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block text-xs text-[#d4af37] uppercase tracking-wider font-bold"
                >
                  {t.contact.name_label}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.name_placeholder}
                  className="w-full rounded-xl bg-[#050507] border border-[#d4af37]/20 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-neutral-500 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-xs text-[#d4af37] uppercase tracking-wider font-bold"
                >
                  {t.contact.email_label}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.email_placeholder}
                  className={`w-full rounded-xl bg-[#050507] border border-[#d4af37]/20 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-neutral-500 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-colors ${
                    isRtl ? 'text-right placeholder:text-right' : 'text-left'
                  }`}
                />
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <label
                  htmlFor="contact-service"
                  className="block text-xs text-[#d4af37] uppercase tracking-wider font-bold"
                >
                  {t.contact.service_label}
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl bg-[#050507] border border-[#d4af37]/20 px-4 py-3.5 text-sm sm:text-base text-white focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-colors"
                >
                  <option value="">{t.contact.service_placeholder}</option>
                  {SERVICES.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {isRtl ? service.title_ar : service.title_en}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs text-[#d4af37] uppercase tracking-wider font-bold"
                >
                  {t.contact.msg_label}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.msg_placeholder}
                  className="w-full rounded-xl bg-[#050507] border border-[#d4af37]/20 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-neutral-500 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-colors resize-none"
                />
              </div>

              {(status === 'success_wa' || status === 'success_api' || status === 'error') && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`col-span-1 md:col-span-2 flex items-start gap-3 p-4 rounded-xl text-sm border ${
                    status === 'error'
                      ? 'bg-red-500/10 border-red-500/30 text-red-200'
                      : 'bg-[#d4af37]/10 border-[#d4af37]/30 text-[#f6e05e]'
                  }`}
                >
                  <TickCircle size={20} aria-hidden="true" className="flex-shrink-0 mt-0.5" />
                  <span>
                    {status === 'success_api'
                      ? t.contact.success_api
                      : status === 'error'
                      ? t.contact.error_api
                      : t.contact.success_whatsapp}
                  </span>
                </div>
              )}

              <div className="col-span-1 md:col-span-2 flex flex-col sm:flex-row gap-3">
                <m.button
                  whileHover={{ scale: 1.015, transition: { duration: 0.18 } }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-gold flex-1 py-4 px-6 rounded-xl text-base font-bold disabled:opacity-60 flex items-center justify-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                >
                  <span>
                    {status === 'submitting'
                      ? t.contact.sending
                      : hasApiEndpoint
                      ? t.contact.send_api
                      : t.contact.send}
                  </span>
                  {hasApiEndpoint ? (
                    <Send size={19} aria-hidden="true" />
                  ) : (
                    <MessageCircle size={19} aria-hidden="true" />
                  )}
                </m.button>

                <m.button
                  whileHover={{ scale: 1.015, transition: { duration: 0.18 } }}
                  whileTap={{ scale: 0.985 }}
                  type="button"
                  onClick={handleEmailFallback}
                  className="btn-gold-outline sm:w-auto py-4 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>{t.contact.send_email_alt}</span>
                </m.button>
              </div>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
