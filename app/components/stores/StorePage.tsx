import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JapaneseYen, MapPin } from "lucide-react";
import {
  JA_PRICES,
  JA_STORES,
  jaAddressLine,
  jaStore,
  type JaStoreId,
} from "../../config/ja";
import { storeJsonLd } from "../../config/structured-data";
import {
  JA_DISPLAY,
  JaContactLinks,
  JaFaq,
  JaHeading,
  JaShell,
  JsonLd,
} from "../ja/JaUi";

export function storeMetadata(id: JaStoreId): Metadata {
  const store = jaStore(id);
  return {
    title: { absolute: store.title },
    description: store.description,
    alternates: { canonical: `/${id}` },
    openGraph: {
      title: store.title,
      description: store.description,
      type: "website",
      locale: "ja_JP",
      url: `/${id}`,
      images: [store.guide.hero],
    },
  };
}

export function StorePage({ id }: { id: JaStoreId }) {
  const store = jaStore(id);
  const { guide } = store;
  const address = jaAddressLine(store);
  // With "ビル名 + 階" in the query Google pins every tenant of the building, so search by street number only.
  const mapQuery = address.replace(/\s\S+\d+F$/, "");
  const details = [
    { term: "住所", value: address || store.area, note: store.addressNote },
    {
      term: "営業時間",
      value: `11:00〜21:00${store.openDaily ? "（年中無休）" : ""}`,
      note: store.visitNote,
    },
    { term: "設備", value: store.facilities, note: "" },
    { term: "対応言語", value: store.languages, note: "" },
    { term: "お支払い", value: store.payments, note: "" },
  ].filter((item) => item.value);

  return (
    <JaShell>
      <section
        id="top"
        aria-label={`${store.label}のご案内`}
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
              {store.label}への行き方
            </a>
          </div>
          <p className="mt-6 text-[14px] leading-relaxed text-white/80">
            写真はイメージです。
          </p>
        </div>
      </section>

      <section id="access" className="bg-white py-[64px] md:py-[120px]">
        <div className="site-width grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <JaHeading>{store.label}の場所と営業時間</JaHeading>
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
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&hl=ja&z=17&output=embed`}
                title={`${store.label}の地図`}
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
                Googleマップで道順を見る
              </a>
            </div>
          ) : (
            <div className="self-start bg-[#dfe6ec] p-6 md:p-10">
              <h3
                className={`${JA_DISPLAY} text-[22px] leading-[1.5] md:text-[28px]`}
              >
                住所はメッセージでお送りします
              </h3>
              <p className="mb-6 mt-4 text-[15px] leading-[1.9] md:text-[16px]">
                「大阪店の場所を教えてください」とお送りください。当日の空き状況も一緒にお答えします。
              </p>
              <JaContactLinks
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
          <JaHeading>{store.label}でできること</JaHeading>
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
            <JaHeading lead="4店舗共通、税込の価格帯です。オリジナルデザインや大きな作品は、ご相談のうえでお見積もりします。">
              {store.label}の料金
            </JaHeading>
            <Link
              href="/ja#price"
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-white px-8 text-[16px] font-bold text-[#16233f] transition-opacity hover:opacity-90 sm:w-auto"
            >
              <JapaneseYen size={20} aria-hidden />
              大きさを比べて見る
            </Link>
          </div>
          <dl className="border-b border-white/25">
            {JA_PRICES.map((row) => (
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

      <JaFaq faqs={store.faqs} heading={`${store.label}のよくある質問`} />

      <section id="contact" className="bg-[#dfe6ec] py-[64px] md:py-[100px]">
        <div className="site-width grid gap-8 lg:grid-cols-2 lg:gap-16">
          <JaHeading lead="空き状況やデザインの相談は、メッセージでも受け付けています。WhatsAppは4店舗共通の窓口です。店舗名を添えてお送りください。">
            来店の前に、聞いておきたいことがあれば。
          </JaHeading>
          <div className="lg:pt-3">
            <JaContactLinks contacts={guide.contacts} />
          </div>
        </div>
      </section>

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
            href={`/#${id}`}
            className="mt-5 inline-flex min-h-11 items-center text-[15px] font-bold underline underline-offset-4 md:mt-0"
          >
            {guide.nav} studio details in English
          </Link>
        </div>
      </section>

      <nav
        aria-label="ほかの店舗"
        className="border-t border-[#16233f]/25 bg-white py-[48px] md:py-[72px]"
      >
        <div className="site-width">
          <h2 className={`${JA_DISPLAY} text-[22px] leading-snug md:text-[28px]`}>
            ほかの店舗
          </h2>
          <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
            {JA_STORES.filter((item) => item.id !== id).map((item) => (
              <li key={item.id} className="border-t border-[#16233f]/25">
                <Link
                  href={`/${item.id}`}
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
      <JsonLd data={storeJsonLd(store)} />
    </JaShell>
  );
}
