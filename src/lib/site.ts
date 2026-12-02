/**
 * Canonical site URL — the single source for absolute links (SEO metadata,
 * sitemap, structured data, emails, WhatsApp messages).
 * Set NEXT_PUBLIC_SITE_URL per environment; falls back to production.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://truetaste.in').replace(/\/$/, '');
