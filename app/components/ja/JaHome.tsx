import Image from "next/image";
import Link from "next/link";
import { JapaneseYen, MapPin } from "lucide-react";
import {
  JA_FAQS,
  JA_PRICES,
  JA_STORES,
  jaAddressLine,
} from "../../config/ja";
import { SocialIcon } from "../shared/SocialIcon";
import { JA_DISPLAY, JaFaq, JaHeading } from "./JaUi";

export function JaHero() {
  return (
    <section
      id="top"
      aria-label="予約不要のタトゥースタジオ"
      className="relative flex min-h-[640px] items-end overflow-hidden bg-[#0b1518] text-white md:min-h-[820px]"
    >
      <Image
        src="/images/work-sakura.webp"
        alt="前腕に入った、細い線の桜のタトゥー"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_30%] md:object-[50%_38%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1518] via-[#0b1518]/55 to-[#0b1518]/10 md:bg-gradient-to-r md:from-[#0b1518] md:via-[#0b1518]/60 md:to-transparent" />
      <div className="site-width relative w-full pb-12 pt-[260px] md:pb-24 md:pt-[180px]">
        <h1>
          <span className="block text-[14px] font-bold leading-relaxed md:text-[18px]">
            大阪・京都・渋谷・新宿のタトゥースタジオ
          </span>
          <span
            className={`${JA_DISPLAY} mt-4 block text-[36px] leading-[1.35] md:mt-6 md:text-[76px] md:leading-[1.25]`}
          >
            予約なしで、
            <br />
            今日、タトゥーを。
          </span>
        </h1>
        <p className="mt-5 max-w-[30em] text-[15px] leading-[1.9] md:mt-7 md:text-[18px]">
          当日来店、当日施術。はじめての小さなワンポイントから、店頭で相談できます。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#stores"
            className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#c8102e] px-8 text-[16px] font-bold text-white transition-opacity hover:opacity-90"
          >
            <MapPin size={20} aria-hidden />
            近くの店舗を選ぶ
          </a>
          <a
            href="#price"
            className="inline-flex min-h-14 items-center justify-center gap-3 bg-white px-8 text-[16px] font-bold text-[#16233f] transition-opacity hover:opacity-90"
          >
            <JapaneseYen size={20} aria-hidden />
            サイズ別の料金を見る
          </a>
        </div>
      </div>
    </section>
  );
}

const WORRIES = [
  {
    worry: "予約の電話が、もう緊張する。",
    answer:
      "予約はいりません。11:00〜21:00のあいだに、そのままお越しください。",
  },
  {
    worry: "小さいのを一つだけ、でもいい？",
    answer:
      "3cmまでのワンポイントから歓迎しています。まずは小さく始める方も、遠慮なくどうぞ。",
  },
  {
    worry: "いくらかかるか、分からない。",
    answer:
      "サイズごとの価格帯を公開しています。施術の前に、料金と所要時間をお伝えします。",
  },
  {
    worry: "デザインが決まりきっていない。",
    answer:
      "参考画像だけでも大丈夫です。図柄・サイズ・入れる場所を、彫師と相談して決められます。",
  },
];

export function JaFirstTime() {
  return (
    <section id="first" className="py-[64px] md:py-[120px]">
      <div className="site-width">
        <JaHeading lead="一生残るものだから、迷って当たり前です。施術を始めるのは、デザインと料金に納得していただいてから。">
          はじめての不安に、先に答えます。
        </JaHeading>
        <dl className="mt-10 grid gap-x-16 md:mt-16 md:grid-cols-2">
          {WORRIES.map((item) => (
            <div
              key={item.worry}
              className="border-t border-[#16233f]/25 py-7 md:py-9"
            >
              <dt
                className={`${JA_DISPLAY} text-[20px] leading-[1.5] md:text-[26px]`}
              >
                {item.worry}
              </dt>
              <dd className="mt-3 text-[15px] leading-[1.9] md:text-[16px]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function JaPrice() {
  return (
    <section
      id="price"
      className="bg-[#16233f] py-[64px] text-white md:py-[120px]"
    >
      <div className="site-width">
        <JaHeading lead="4店舗共通、国内外のお客様も同じ料金です。四角は、実際の大きさの比率で並べています。">
          料金は、大きさで選べます。
        </JaHeading>
        <ul className="mt-10 [--u:2.6px] md:mt-20 md:grid md:grid-cols-5 md:gap-6 md:[--u:5.6px] xl:[--u:8px]">
          {JA_PRICES.map((row) => (
            <li
              key={row.name}
              className="flex items-center gap-6 border-t border-white/25 py-5 md:flex-col md:items-start md:justify-end md:border-0 md:py-0"
            >
              <div className="flex w-[56px] shrink-0 justify-center md:w-auto">
                <span
                  aria-hidden
                  className="block bg-[#b9c9dc]"
                  style={{
                    width: `calc(var(--u) * ${row.width})`,
                    height: `calc(var(--u) * ${row.height})`,
                  }}
                />
              </div>
              <div className="min-w-0 md:w-full md:border-t md:border-white/25 md:pt-5">
                <h3 className="text-[16px] font-bold leading-snug md:text-[18px]">
                  {row.name}
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-white/80">
                  {row.size}
                </p>
                <p className="mt-2 text-[17px] font-bold leading-snug md:text-[18px]">
                  {row.price}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 border-t border-white/25 pt-6 text-[15px] leading-[1.9] md:text-[16px]">
          表示は税込です。オリジナルデザインや大きな作品は、ご相談のうえでお見積もりします。
        </p>
      </div>
    </section>
  );
}

const DESIGNS = [
  { src: "/images/work-sakura.webp", name: "桜", alt: "桜のタトゥー" },
  { src: "/images/work-wave.webp", name: "波", alt: "肩に入った波のタトゥー" },
  { src: "/images/work-dragon.webp", name: "龍", alt: "背中に入った龍のタトゥー" },
  { src: "/images/work-tiger.webp", name: "虎", alt: "腕に入った虎のタトゥー" },
  { src: "/images/work-mask.webp", name: "般若", alt: "般若の面のタトゥー" },
];

export function JaDesigns() {
  const instagram = JA_STORES.flatMap((store) =>
    store.guide.contacts
      .filter((contact) => contact.channel === "Instagram")
      .map((contact) => ({ label: store.label, href: contact.href })),
  );
  return (
    <section id="designs" className="bg-[#dfe6ec] py-[64px] md:py-[120px]">
      <div className="site-width">
        <JaHeading lead="細い線のワンポイントから、色の入った和柄まで。漢字や、お持ち込みのデザインも相談できます。">
          桜を一輪。それとも、龍を大きく。
        </JaHeading>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 md:mt-16 md:grid-cols-6 md:gap-x-5 md:gap-y-12">
          {DESIGNS.map((design, index) => (
            <li
              key={design.name}
              className={
                index === 0
                  ? "col-span-2 md:col-span-2 md:row-span-1"
                  : index < 3
                    ? "md:col-span-2"
                    : "md:col-span-3"
              }
            >
              <div
                className={`relative w-full ${index < 3 ? "aspect-[4/5]" : "aspect-[4/5] md:aspect-[4/3]"}`}
              >
                <Image
                  src={design.src}
                  alt={design.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 768px) 33vw, 100vw"
                      : "(min-width: 768px) 50vw, 50vw"
                  }
                  className="object-cover"
                />
              </div>
              <h3
                className={`${JA_DISPLAY} mt-3 text-[20px] leading-snug md:text-[24px]`}
              >
                {design.name}
              </h3>
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t border-[#16233f]/25 pt-6 md:flex md:items-start md:justify-between md:gap-10">
          <p className="max-w-[36em] text-[15px] leading-[1.9]">
            掲載写真はデザインのイメージです。仕上がりは、サイズ・入れる場所・担当の彫師によって変わります。最近の作品は、各店のInstagramでご覧ください。
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 md:mt-0">
            {instagram.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold underline underline-offset-4"
                >
                  <SocialIcon channel="Instagram" />
                  {item.label}の作品
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "来店する",
    body: "営業時間内に、そのままお越しください。先に空き状況を聞きたい方は、メッセージでどうぞ。",
  },
  {
    title: "相談する",
    body: "図柄、サイズ、入れる場所を決めます。料金と所要時間もここでお伝えします。",
  },
  {
    title: "デザインを確かめる",
    body: "仕上がりの絵と位置を、彫師と一緒に確認します。直したいところは遠慮なく。",
  },
  {
    title: "施術を受ける",
    body: "最後の確認が済んでから始めます。休憩したくなったら、いつでも声をかけてください。",
  },
  {
    title: "ケアを聞いて帰る",
    body: "保護、洗い方、保湿のしかたを説明します。帰ったあとの連絡先もお伝えします。",
  },
];

export function JaFlow() {
  return (
    <section id="flow" className="py-[64px] md:py-[120px]">
      <div className="site-width grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <JaHeading>来店から、その日のうちに。</JaHeading>
          <div className="relative mt-8 aspect-[4/3] w-full md:mt-12">
            <Image
              src="/images/artist-hands.webp"
              alt="黒い手袋をした手で、タトゥーマシンを準備しているところ"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-5 text-[14px] leading-[1.9]">
            大きなデザインは、丸一日または複数回の施術になる場合があります。
          </p>
        </div>
        <ol>
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[44px_1fr] border-t border-[#16233f]/25 py-6 md:grid-cols-[72px_1fr] md:py-8"
            >
              <span
                className={`${JA_DISPLAY} text-[24px] leading-none text-[#c8102e] md:text-[34px]`}
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-[18px] font-bold leading-snug md:text-[22px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.9] md:text-[16px]">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function JaStores() {
  return (
    <section id="stores" className="bg-white py-[64px] md:py-[120px]">
      <div className="site-width">
        <JaHeading lead="どの店舗も予約不要、料金は共通です。行きやすい店舗を選んでください。">
          大阪、京都、渋谷、新宿。
        </JaHeading>
        <ul className="mt-10 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
          {JA_STORES.map((store) => (
            <li key={store.id} className="flex flex-col">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={store.guide.hero}
                  alt={store.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3
                className={`${JA_DISPLAY} mt-5 text-[26px] leading-snug md:text-[34px]`}
              >
                {store.label}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.8]">
                {jaAddressLine(store) || `${store.area}。${store.addressNote}`}
              </p>
              <p className="mt-1 text-[15px] leading-[1.8]">
                11:00〜21:00{store.openDaily ? "／年中無休" : ""}
              </p>
              {store.id === "shinjuku" ? (
                <p className="mt-1 text-[15px] leading-[1.8]">
                  {store.visitNote}
                </p>
              ) : null}
              <div className="mt-auto pt-5">
                <Link
                  href={`/${store.id}`}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#c8102e] px-8 text-[16px] font-bold text-white transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <MapPin size={20} aria-hidden />
                  {store.label}の行き方を見る
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[14px] leading-relaxed">写真はイメージです。</p>
      </div>
    </section>
  );
}

export function JaHomeFaq() {
  return <JaFaq faqs={JA_FAQS} heading="よくある質問" />;
}
