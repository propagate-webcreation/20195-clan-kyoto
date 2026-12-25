import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JapaneseYen, MapPin } from "lucide-react";
import {
  JA_PRICES,
  jaAddressLine,
  jaStore,
  type JaStoreId,
} from "../../config/ja";
import { STORE_IDS, enStore } from "../../config/en-stores";
import { PRICE_ROWS } from "../../config/studios";
import { storeJsonLd } from "../../config/structured-data";
import {
  JA_DISPLAY,
  JaContactLinks,
  JaFaq,
  JaHeading,
  JaShell,
  JsonLd,
} from "../ja/JaUi";

export type StoreLang = "ja" | "en";

/** 日本語版と英語版は同じデザイン。言語で変わる共通の文言だけをここに置く。 */
const UI = {
  ja: {
    base: "",
    guideLabel: (store: string) => `${store}のご案内`,
    directions: (store: string) => `${store}への行き方`,
    photoNote: "写真はイメージです。",
    accessHeading: (store: string) => `${store}の場所と営業時間`,
    address: "住所",
    hours: "営業時間",
    openDaily: "（年中無休）",
    facilities: "設備",
    languages: "対応言語",
    payments: "お支払い",
    mapTitle: (store: string) => `${store}の地図`,
    openMap: "Googleマップで道順を見る",
    askAddress: "住所はメッセージでお送りします",
    askAddressBody:
      "「大阪店の場所を教えてください」とお送りください。当日の空き状況も一緒にお答えします。",
    aboutHeading: (store: string) => `${store}でできること`,
    priceHeading: (store: string) => `${store}の料金`,
    priceLead:
      "4店舗共通、税込の価格帯です。オリジナルデザインや大きな作品は、ご相談のうえでお見積もりします。",
    priceHref: "/ja#price",
    priceLink: "大きさを比べて見る",
    faqHeading: (store: string) => `${store}のよくある質問`,
    contactHeading: "来店の前に、聞いておきたいことがあれば。",
    contactLead:
      "空き状況やデザインの相談は、メッセージでも受け付けています。WhatsAppは4店舗共通の窓口です。店舗名を添えてお送りください。",
    others: "ほかの店舗",
  },
  en: {
    base: "/en",
    guideLabel: (store: string) => `${store} studio`,
    directions: (store: string) => `Find the ${store} studio`,
    photoNote: "Photos are for illustration.",
    accessHeading: (store: string) => `${store} studio location and hours`,
    address: "Address",
    hours: "Hours",
    openDaily: " (open daily)",
    facilities: "Studio",
    languages: "Languages",
    payments: "Payment",
    mapTitle: (store: string) => `Map of the ${store} studio`,
    openMap: "Get directions in Google Maps",
    askAddress: "We send the address by message",
    askAddressBody:
      "Message us and ask where the Osaka studio is. We will also tell you about availability that day.",
    aboutHeading: (store: string) => `What to expect in ${store}`,
    priceHeading: (store: string) => `${store} prices`,
    priceLead:
      "The same price ranges apply at all four studios, tax included. Custom and large projects are priced upon consultation.",
    priceHref: "/#pricing",
    priceLink: "See the price list",
    faqHeading: (store: string) => `${store} studio FAQ`,
    contactHeading: "Anything to ask before you visit?",
    contactLead:
      "Message us about availability or your design. All four studios share one WhatsApp account, so please include the studio name.",
    others: "Other studios",
  },
} as const;

function storeFor(id: JaStoreId, lang: StoreLang) {
  return lang === "en" ? enStore(id) : jaStore(id);
}

export function storeMetadata(
  id: JaStoreId,
  lang: StoreLang = "ja",
): Metadata {
  const store = storeFor(id, lang);
  const path = `${UI[lang].base}/${id}`;
  return {
    title: { absolute: store.title },
    description: store.description,
    alternates: {
      canonical: path,
      languages: { ja: `/${id}`, en: `/en/${id}`, "x-default": `/en/${id}` },
    },
    openGraph: {
      title: store.title,
      description: store.description,
      type: "website",
      locale: lang === "en" ? "en_US" : "ja_JP",
      url: path,
      images: [store.guide.hero],
    },
  };
}

export function StorePage({
  id,
  lang = "ja",
}: {
  id: JaStoreId;
  lang?: StoreLang;
}) {
  const t = UI[lang];
  const store = storeFor(id, lang);
  const { guide } = store;
  const jaAddress = jaAddressLine(jaStore(id));
  const address = jaAddress && lang === "en" ? guide.address : jaAddress;
  const prices = lang === "en" ? PRICE_ROWS : JA_PRICES;
  // With "ビル名 + 階" in the query Google pins every tenant of the building, so search by street number only.
  const mapQuery = jaAddress.replace(/\s\S+\d+F$/, "");
  const details = [
    { term: t.address, value: address || store.area, note: store.addressNote },
    {
      term: t.hours,
      value: `11:00${lang === "en" ? "–" : "〜"}21:00${store.openDaily ? t.openDaily : ""}`,
      note: store.visitNote,
    },
    { term: t.facilities, value: store.facilities, note: "" },
    { term: t.languages, value: store.languages, note: "" },
    { term: t.payments, value: store.payments, note: "" },
  ].filter((item) => item.value);

  return (
    <JaShell lang={lang}>
      <section
        id="top"
        aria-label={t.guideLabel(store.label)}
        className="bg-[#16233f] pt-[88px] text-white md:grid md:min-h-[720px] md:grid-cols-2 md:pt-[100px]"
      >
        <div className="relative h-[300px] md:order-2 md:h-auto">
          <Image
            src={guide.hero}
            alt={store.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 md:py-16 lg:px-16">
          <h1>
            <span className="block text-[15px] font-bold leading-relaxed md:text-[18px]">
              WALK-IN TATTOO STUDIO {store.label}
            </span>
            <span
              className={`${JA_DISPLAY} mt-4 block text-[32px] leading-[1.4] [word-break:auto-phrase] md:text-[50px] md:leading-[1.3]`}
            >
              {store.heading}
            </span>
          </h1>
          <p className="mt-6 max-w-[32em] text-[15px] leading-[1.9] md:text-[17px]">
            {store.lead}
          </p>
          <div className="mt-8">
            <a
              href="#access"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#c8102e] px-8 text-[16px] font-bold text-white transition-opacity hover:opacity-90 sm:w-auto"
            >
              <MapPin size={20} aria-hidden />
              {t.directions(store.label)}
            </a>
          </div>
          <p className="mt-6 text-[14px] leading-relaxed text-white/80">
            {t.photoNote}
          </p>
        </div>
      </section>

      <section id="access" className="bg-white py-[64px] md:py-[120px]">
        <div className="site-width grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <JaHeading>{t.accessHeading(store.label)}</JaHeading>
            <dl className="mt-8 border-b border-[#16233f]/25 md:mt-12">
              {details.map((item) => (
                <div
                  key={item.term}
                  className="grid gap-1 border-t border-[#16233f]/25 py-5 sm:grid-cols-[120px_1fr] sm:gap-4"
                >
                  <dt className="text-[14px] font-bold leading-[1.8] md:text-[15px]">
                    {item.term}
                  </dt>
                  <dd className="min-w-0 text-[15px] leading-[1.8] md:text-[16px]">
                    {item.value}
                    {item.note ? (
                      <span className="mt-1 block text-[14px] leading-[1.8]">
                        {item.note}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          {address ? (
            <div>
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&hl=${lang}&z=17&output=embed`}
                title={t.mapTitle(store.label)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[320px] w-full border-0 md:h-[460px]"
              />
              <a
                href={guide.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-14 w-full items-center justify-center gap-3 bg-[#c8102e] px-8 text-[16px] font-bold text-white transition-opacity hover:opacity-90"
              >
                <MapPin size={20} aria-hidden />
                {t.openMap}
              </a>
            </div>
          ) : (
            <div className="self-start bg-[#dfe6ec] p-6 md:p-10">
              <h3
                className={`${JA_DISPLAY} text-[22px] leading-[1.5] md:text-[28px]`}
              >
                {t.askAddress}
              </h3>
              <p className="mb-6 mt-4 text-[15px] leading-[1.9] md:text-[16px]">
                {t.askAddressBody}
              </p>
              <JaContactLinks
                lang={lang}
                contacts={guide.contacts.filter(
                  (contact) =>
                    contact.channel === "WhatsApp" ||
                    contact.channel === "Instagram",
                )}
              />
            </div>
          )}
        </div>
      </section>

      <section id="about" className="py-[64px] md:py-[120px]">
        <div className="site-width grid gap-10 lg:grid-cols-2 lg:gap-16">
          <JaHeading>{t.aboutHeading(store.label)}</JaHeading>
          <ul className="border-b border-[#16233f]/25">
            {store.points.map((point) => (
              <li
                key={point}
                className="border-t border-[#16233f]/25 py-6 text-[16px] leading-[1.9] md:text-[18px]"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="price"
        className="bg-[#16233f] py-[64px] text-white md:py-[100px]"
      >
        <div className="site-width grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <JaHeading lead={t.priceLead}>
              {t.priceHeading(store.label)}
            </JaHeading>
            <Link
              href={t.priceHref}
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-white px-8 text-[16px] font-bold text-[#16233f] transition-opacity hover:opacity-90 sm:w-auto"
            >
              <JapaneseYen size={20} aria-hidden />
              {t.priceLink}
            </Link>
          </div>
          <dl className="border-b border-white/25">
            {prices.map((row) => (
              <div
                key={row.name}
                className="flex items-baseline justify-between gap-4 border-t border-white/25 py-4"
              >
                <dt className="min-w-0 text-[16px] font-bold leading-relaxed">
                  {row.name}
                  <span className="block text-[14px] font-normal text-white/80 md:ml-3 md:inline">
                    {row.size}
                  </span>
                </dt>
                <dd className="text-[16px] font-bold leading-relaxed">
                  {row.price}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <JaFaq faqs={store.faqs} heading={t.faqHeading(store.label)} />

      <section id="contact" className="bg-[#dfe6ec] py-[64px] md:py-[100px]">
        <div className="site-width grid gap-8 lg:grid-cols-2 lg:gap-16">
          <JaHeading lead={t.contactLead}>{t.contactHeading}</JaHeading>
          <div className="lg:pt-3">
            <JaContactLinks contacts={guide.contacts} lang={lang} />
          </div>
        </div>
      </section>

      {lang === "ja" ? (
        <section
          id="visitors"
          lang="en"
          aria-label="Information in English"
          className="bg-white py-[48px] md:py-[72px]"
        >
          <div className="site-width max-w-[1600px] md:flex md:items-end md:justify-between md:gap-12">
            <div className="max-w-[640px]">
              <h2 className="text-[20px] font-bold leading-snug md:text-[26px]">
                Walk-in tattoo studio in {guide.nav}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed md:text-[16px]">
                {guide.summary} {guide.address}
              </p>
            </div>
            <Link
              href={`/en/${id}`}
              className="mt-5 inline-flex min-h-11 items-center text-[15px] font-bold underline underline-offset-4 md:mt-0"
            >
              {guide.nav} studio details in English
            </Link>
          </div>
        </section>
      ) : null}

      <nav
        aria-label={t.others}
        className="border-t border-[#16233f]/25 bg-white py-[48px] md:py-[72px]"
      >
        <div className="site-width">
          <h2 className={`${JA_DISPLAY} text-[22px] leading-snug md:text-[28px]`}>
            {t.others}
          </h2>
          <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
            {STORE_IDS.filter((other) => other !== id)
              .map((other) => storeFor(other, lang))
              .map((item) => (
                <li key={item.id} className="border-t border-[#16233f]/25">
                  <Link
                    href={`${t.base}/${item.id}`}
                    className="block py-5 text-[17px] font-bold leading-relaxed hover:text-[#c8102e]"
                  >
                    {item.label}
                    <span className="block text-[14px] font-normal">
                      {item.area}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>
      <JsonLd data={storeJsonLd(store, lang)} />
    </JaShell>
  );
}
