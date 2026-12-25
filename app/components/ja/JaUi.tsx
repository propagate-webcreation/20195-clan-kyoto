import type { ReactNode } from "react";
import type { ContactChannel, StoreContact } from "../../config/store-guide";
import type { Faq } from "../../config/ja";
import { faqJsonLd } from "../../config/structured-data";
import { SocialIcon } from "../shared/SocialIcon";

// 墨がにじんだような線の書体（Shippori Antique B1）。日本語ページの見出しだけに使う。
export const JA_DISPLAY = "font-[family-name:var(--font-ja-display)]";

/** 内側の div は、サイト共通の「セクションをぼかして出す」動きを日本語ページに掛けないためのもの。 */
export function JaShell({
  children,
  lang = "ja",
}: {
  children: ReactNode;
  lang?: "ja" | "en";
}) {
  return (
    <div
      lang={lang}
      className="bg-[#f3f5f5] font-[family-name:var(--font-jp)] text-[#16233f]"
    >
      <div>{children}</div>
    </div>
  );
}

export function JaHeading({
  children,
  lead,
}: {
  children: ReactNode;
  lead?: string;
}) {
  return (
    <div className="max-w-[760px]">
      <h2
        className={`${JA_DISPLAY} text-[28px] leading-[1.4] md:text-[46px] md:leading-[1.3]`}
      >
        {children}
      </h2>
      {lead ? (
        <p className="mt-5 text-[15px] leading-[1.9] md:text-[17px]">{lead}</p>
      ) : null}
    </div>
  );
}

const CONTACT_STYLE: Record<ContactChannel, string> = {
  Facebook: "bg-[#16233f] text-white",
  Instagram: "bg-[#a02a78] text-white",
  LINE: "bg-[#06C755] text-white",
  TikTok: "bg-[#16233f] text-white",
  WhatsApp: "bg-[#0c7468] text-white",
};

const CONTACT_LABEL: Record<ContactChannel, string> = {
  Facebook: "Facebookを見る",
  Instagram: "Instagramで相談する",
  LINE: "LINEで相談する",
  TikTok: "TikTokを見る",
  WhatsApp: "WhatsAppで相談する",
};

export function JaContactLinks({
  contacts,
  lang = "ja",
}: {
  contacts: StoreContact[];
  lang?: "ja" | "en";
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {contacts.map((contact) => (
        <li key={contact.href}>
          <a
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-14 w-full items-center justify-center gap-3 px-5 text-[15px] font-bold transition-opacity hover:opacity-90 ${CONTACT_STYLE[contact.channel]}`}
          >
            <SocialIcon channel={contact.channel} />
            {lang === "en" ? contact.label : CONTACT_LABEL[contact.channel]}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function JaFaq({ faqs, heading }: { faqs: Faq[]; heading: string }) {
  return (
    <section id="faq" className="py-[64px] md:py-[120px]">
      <div className="site-width grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <JaHeading>{heading}</JaHeading>
        <div className="border-b border-[#16233f]/25">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="faq-row border-t border-[#16233f]/25"
            >
              <summary className="flex min-h-14 cursor-pointer items-start gap-4 py-5">
                <span className="min-w-0 flex-1 text-[16px] font-bold leading-relaxed md:text-[18px]">
                  {faq.q}
                </span>
                <span className="faq-plus text-[22px] leading-none" aria-hidden>
                  +
                </span>
              </summary>
              <p className="pb-6 pr-8 text-[15px] leading-[1.9] md:text-[16px]">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
