import { Plus } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Faq as FaqItem } from "@/data/seo-content";
import { pick } from "@/lib/localize";
import { faqJsonLd } from "@/lib/seo";

/**
 * Visible FAQ (native <details>, no client JS) plus matching FAQPage JSON-LD.
 * The markup and the schema are generated from the same data so they can never disagree.
 */
export async function Faq({
  items,
  tone = "light",
}: {
  items: FaqItem[];
  tone?: "light" | "sand";
}) {
  const locale = await getLocale();
  const t = await getTranslations("faq");
  const list = items.map((i) => ({ q: pick(i.q, locale), a: pick(i.a, locale) }));

  return (
    <Section tone={tone} labelledBy="faq-title">
      <JsonLd data={faqJsonLd(list)} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal>
          <SectionHeading id="faq-title" eyebrow={t("eyebrow")} title={t("title")} />
        </Reveal>
        <Reveal delay={100}>
          <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {list.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-medium">{item.q}</h3>
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-stone">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
