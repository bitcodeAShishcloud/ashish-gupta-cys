/*
 * Single source of truth for the canonical site origin. Root layout
 * (metadataBase + canonicals), sitemap.ts and robots.ts all import it, so
 * canonical/sitemap/robots URLs can never drift apart.
 */
export const SITE_URL = "https://www.ashishcys.cyou";
