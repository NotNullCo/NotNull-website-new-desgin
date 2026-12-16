export const SITE_CONFIG = {
  brandName: 'Not Null',
  brandFullNameAr: 'شركة Not Null للحلول البرمجية',
  brandFullNameEn: 'Not Null Software Solutions',
  whatsappNumber: '967776661971',
  phoneDisplay: '+967 776 661 971',
  phoneHref: 'tel:+967776661971',
  contactEmail: 'abdu.khalid.dev@gmail.com',
  /** Optional JSON POST endpoint (e.g. Formspree, Web3Forms, or Vercel API route). */
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
} as const;

export const FEATURE_FLAGS = {
  showTeamSection: false,
  /** Disabled until real client testimonials replace placeholder entries. */
  showTestimonialsSection: false,
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
