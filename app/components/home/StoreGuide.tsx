import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STORE_GUIDE, type ContactChannel } from "../../config/store-guide";
import { DirectionsLink } from "../shared/DirectionsLink";
import { SocialIcon } from "../shared/SocialIcon";
import { WhatsAppQr } from "../shared/WhatsAppQr";

const contactClass: Record<ContactChannel, string> = {
  Facebook: "bg-white text-black hover:opacity-90",
  Instagram:
    "bg-gradient-to-r from-[#833ab4] to-[#fd1d1d] text-white hover:opacity-90",
  LINE: "bg-[#06C755] text-white hover:opacity-90",
  TikTok: "bg-white text-black hover:opacity-90",
  WhatsApp: "bg-[#128C7E] text-white hover:opacity-90",
};

export function StoreGuide() {
  return (
    <div id="stores">
      <nav
        aria-label="Jump to a studio"
        className="sticky top-[88px] z-30 border-y border-white/15 bg-[#0a0a0a] md:top-[100px]"
      >
        <ul className="mx-auto grid max-w-[1600px] grid-cols-4">
          {STORE_GUIDE.map((store) => (
            <li key={store.id} className="min-w-0">
              <a
                href={`#${store.id}`}
                className="flex min-h-12 items-center justify-center px-1 text-center text-[13px] font-bold leading-tight text-white md:text-[16px]"
              >
                {store.nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {STORE_GUIDE.map((store, index) => (
        <section
          key={store.id}
          id={store.id}
          aria-label={store.name || `Walk-in tattoo studio in ${store.nav}`}
          className={`scroll-mt-[140px] py-[50px] md:scroll-mt-[156px] md:py-[100px] ${index % 2 === 0 ? "bg-[#0a0a0a]" : "bg-[#111111]"}`}
        >
          <div
            className={`site-width grid items-start gap-10 ${store.photoConfirmed ? "md:grid-cols-2 md:gap-16" : ""}`}
          >
            {store.photoConfirmed && store.hero ? (
              <div className="order-2 min-w-0 md:order-1">
                <Link
                  href={`/en/${store.id}`}
                  aria-label={`${store.nav} studio page`}
                  className="relative block aspect-[4/5] w-full max-w-full"
                >
                  <Image
                    src={store.hero}
                    alt={store.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </Link>
              </div>
            ) : null}

            <div className="order-1 min-w-0 md:order-2">
              {store.logo ? (
                <Image
                  src={store.logo}
                  alt={`${store.nav} walk-in tattoo studio logo`}
                  width={280}
                  height={280}
                  className="mb-6 h-auto w-[140px] md:w-[180px]"
                />
              ) : null}
              <h2 className="display text-[40px] leading-none text-white md:text-[72px]">
                <Link href={`/en/${store.id}`}>
                  {store.city}
                  <span className="text-[#c8102e]">.</span>
                </Link>
              </h2>
              <p className="mt-4 max-w-xl text-left text-[14px] leading-relaxed text-white/85 md:text-[16px]">
                {store.summary}
              </p>
              {store.name ? (
                <p className="mt-4 text-[16px] font-bold leading-snug text-white md:text-[20px]">
                  {store.name}
                </p>
              ) : null}
              {store.opening ? (
                <p className="mt-5 text-[18px] font-bold leading-snug text-[#c8102e] md:text-[26px]">
                  {store.opening}
                </p>
              ) : null}
              <Link
                href={`/en/${store.id}`}
                className="btn-square mt-6 min-h-12 w-full justify-center font-bold md:w-auto"
              >
                <ArrowRight size={20} className="shrink-0" aria-hidden />
                {store.nav} studio page
              </Link>

              <dl className="mt-8 border-t border-white/15">
                {store.area ? (
                  <div className="border-b border-white/15 py-4">
                    <dt className="text-[13px] text-white/60 md:text-[14px]">
                      Area
                    </dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-white md:text-[16px]">
                      {store.area}
                    </dd>
                  </div>
                ) : null}
                <div className="border-b border-white/15 py-4">
                  <dt className="text-[13px] text-white/60 md:text-[14px]">
                    Hours
                  </dt>
                  <dd className="mt-1 text-[14px] leading-relaxed text-white md:text-[16px]">
                    {store.hours}
                  </dd>
                  {store.hoursNote ? (
                    <dd className="mt-2 text-[14px] leading-relaxed text-white/75 md:text-[16px]">
                      {store.hoursNote}
                    </dd>
                  ) : null}
                </div>
                <div className="border-b border-white/15 py-4">
                  <dt className="text-[13px] text-white/60 md:text-[14px]">
                    Price
                  </dt>
                  <dd className="mt-1 text-[14px] leading-relaxed text-white md:text-[16px]">
                    <a href="#pricing" className="border-b border-white/40">
                      See the price list. Prices include tax.
                    </a>
                  </dd>
                </div>
                <div className="border-b border-white/15 py-4">
                  <dt className="text-[13px] text-white/60 md:text-[14px]">
                    Address
                  </dt>
                  <dd className="mt-1 text-[14px] leading-relaxed text-white md:text-[16px]">
                    {store.address}
                    {store.mapUrl ? (
                      <div className="mt-4">
                        <DirectionsLink href={store.mapUrl} />
                      </div>
                    ) : null}
                  </dd>
                </div>
              </dl>

              {store.contacts.length > 0 ? (
                <div className="mt-6 flex flex-col gap-3">
                  {store.contacts.map((contact) => (
                    <a
                      key={contact.href}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-12 w-full items-center justify-center gap-3 px-5 text-[14px] font-bold transition-opacity md:text-[16px] ${contactClass[contact.channel]}`}
                    >
                      <SocialIcon channel={contact.channel} />
                      {contact.label}
                    </a>
                  ))}
                </div>
              ) : null}

              <WhatsAppQr className="mt-6" />

              {store.description ? (
                <p className="mt-8 text-left text-[14px] leading-relaxed text-white/85 md:text-[16px]">
                  {store.description}
                </p>
              ) : null}
              {store.services.length > 0 ? (
                <ul className="mt-6 space-y-3">
                  {store.services.map((service) => (
                    <li
                      key={service}
                      className="border-l border-[#c8102e] pl-4 text-[14px] leading-relaxed text-white md:text-[16px]"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
