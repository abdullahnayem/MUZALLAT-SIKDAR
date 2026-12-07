import type { L } from "@/lib/localize";

/**
 * Canonical origin used for canonical URLs, hreflang, sitemap, Open Graph and JSON-LD.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel we fall back to the production domain so a missing
 * variable never leaks a localhost / preview URL into search results.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

/** Single source of truth for verified company details. Do not add unverified facts here. */
export const site = {
  name: "MUZALLAT SIKDAR",
  nameAr: "مظلات سيكدار",
  country: { en: "Kuwait", ar: "الكويت" } satisfies L,
  phoneDisplay: "+965 9903 9678",
  phoneHref: "tel:+96599039678",
  whatsappHref: "https://wa.me/96599039678",
  whatsappNumber: "96599039678",
  url: resolveSiteUrl(),
  /** Search Console / Bing Webmaster verification tokens (optional, set in the host's env). */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  },
} as const;

/** Website developer credit (shown in the footer). */
export const developer = {
  name: "Abdullah Md. Nayem",
  whatsappNumber: "8801765789104",
  /** Prefilled so the developer knows the chat comes from this site. */
  message: {
    en: "Hi, I saw the MUZALLAT SIKDAR website and would like to talk about a project.",
    ar: "مرحباً، شاهدت موقع مظلات سيكدار وأرغب في التحدث عن مشروع.",
  } satisfies L,
} as const;

/** WhatsApp link, optionally with a prefilled message. */
export function whatsappLink(message?: string): string {
  return message
    ? `${site.whatsappHref}?text=${encodeURIComponent(message)}`
    : site.whatsappHref;
}
