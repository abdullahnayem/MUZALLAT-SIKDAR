import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { localeDir, routing } from "@/i18n/routing";
import { absoluteUrl, localePath } from "@/lib/seo";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
// Standard, neutral Arabic sans-serif (falls back to Tahoma/Arial, the usual Arabic web defaults).
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

/** Namespaces needed by client components (keeps the client payload small). */
const clientNamespaces = [
  "a11y",
  "nav",
  "lang",
  "media",
  "common",
  "contact",
  "projectsPage",
  "galleryPage",
  "error",
] as const;

/** Only the listed slugs/locales exist; anything else gets a real 404 (see app/global-not-found.tsx). */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: t("home.title"), template: `%s | ${t("siteName")}` },
    applicationName: t("siteName"),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: site.verification.google,
      other: site.verification.bing ? { "msvalidate.01": site.verification.bing } : undefined,
    },
    formatDetection: { telephone: true, email: false, address: false },
    // Local-SEO hints (used by Bing and some directories).
    other: { "geo.region": "KW", "geo.placename": "Kuwait" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const all = await getMessages();
  const messages = Object.fromEntries(
    clientNamespaces.map((ns) => [ns, (all as Record<string, unknown>)[ns]]),
  );
  const a11y = await getTranslations({ locale, namespace: "a11y" });

  const fontClasses =
    locale === "ar"
      ? notoArabic.variable
      : `${cormorant.variable} ${montserrat.variable}`;

  const isAr = locale === "ar";
  const business = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": absoluteUrl("/#business"),
    name: isAr ? site.nameAr : site.name,
    alternateName: isAr ? site.name : site.nameAr,
    description: (await getTranslations({ locale, namespace: "meta" }))("home.description"),
    url: absoluteUrl(localePath(locale, "/")),
    telephone: "+96599039678",
    logo: absoluteUrl("/images/brand/logo.png"),
    image: absoluteUrl("/images/brand/logo.png"),
    areaServed: { "@type": "Country", name: isAr ? site.country.ar : site.country.en },
    address: { "@type": "PostalAddress", addressCountry: "KW" },
    knowsLanguage: ["ar", "en"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+96599039678",
      contactType: "customer service",
      areaServed: "KW",
      availableLanguage: ["Arabic", "English"],
    },
    knowsAbout: services.map((s) => (isAr ? s.title.ar : s.title.en)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isAr ? "خدمات مظلات سيكدار" : "MUZALLAT SIKDAR services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: isAr ? s.title.ar : s.title.en,
          url: absoluteUrl(localePath(locale, `/services/${s.slug}`)),
        },
      })),
    },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl(localePath(locale, "/")),
    name: isAr ? site.nameAr : site.name,
    inLanguage: locale,
    publisher: { "@id": absoluteUrl("/#business") },
  };

  return (
    <html lang={locale} dir={localeDir(locale)} className={fontClasses}>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a href="#main" className="skip-link">
            {a11y("skipToContent")}
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </NextIntlClientProvider>
        <JsonLd data={business} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
