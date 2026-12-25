import type { Faq, JaStore } from "./ja";
import { PRICE_ROWS } from "./studios";

export const SITE_ORIGIN = "https://kyoto-walkin-tattoo-studio.com";

/** 確認済みの情報だけを出す。未確認の営業日・住所・電話番号・口コミは項目ごと省く。 */
export function storeJsonLd(store: JaStore, lang: "ja" | "en" = "ja") {
  const { address, guide } = store;
  const en = lang === "en";
  return {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    "@id": `${SITE_ORIGIN}/${store.id}#store`,
    name: guide.name || `WALK-IN TATTOO STUDIO JAPAN ${store.label}`,
    alternateName: `WALK-IN TATTOO STUDIO ${store.label}`,
    description: store.description,
    url: `${SITE_ORIGIN}${en ? "/en" : ""}/${store.id}`,
    logo: `${SITE_ORIGIN}${guide.logo}`,
    priceRange: `${PRICE_ROWS[0].price.split(" ")[0]}${en ? "+" : "〜"}`,
    currenciesAccepted: "JPY",
    ...(address
      ? {
          address: {
            "@type": "PostalAddress",
            postalCode: address.postalCode,
            addressRegion: address.region,
            addressLocality: address.locality,
            streetAddress: address.street,
            addressCountry: "JP",
          },
          hasMap: guide.mapUrl,
        }
      : {
          address: {
            "@type": "PostalAddress",
            addressRegion: en ? "Osaka" : "大阪府",
            addressLocality: en ? "Osaka" : "大阪市",
            addressCountry: "JP",
          },
        }),
    ...(store.openDaily
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "11:00",
            closes: "21:00",
          },
        }
      : {}),
    ...(store.payments ? { paymentAccepted: store.payments } : {}),
    sameAs: guide.contacts
      .filter((contact) => contact.channel !== "WhatsApp")
      .map((contact) => contact.href),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
