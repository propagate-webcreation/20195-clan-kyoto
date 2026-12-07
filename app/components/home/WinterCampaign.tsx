// 冬キャンペーン（先方の画像そのまま）。ヒーローの直下に、いちばん目立つお知らせの節として置く。
// 2027年2月1日 0:00（日本時間）以降は表示しない。リクエストのたびに今の日時で判定する
// （app/page.tsx は searchParams を読むので動的に描画される。ビルド時の日付で固まらない）。
const CAMPAIGN_END_AT = new Date("2027-02-01T00:00:00+09:00").getTime();

export function WinterCampaign() {
  if (Date.now() >= CAMPAIGN_END_AT) return null;

  return (
    <section
      id="winter-campaign"
      aria-label="Winter Campaign"
      className="bg-[#0a0a0a] px-5 py-[88px] sm:px-8 md:py-24"
    >
      {/* 先方の画像をそのまま出す（加工・再圧縮しないため next/image は使わない） */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/winter-campaign.jpg"
        alt="Winter Campaign: Group discount, 3 or more people get 10% off at all locations (Tokyo, Osaka, Kyoto)"
        width={1086}
        height={1448}
        loading="lazy"
        className="mx-auto block h-auto w-full max-w-[420px] md:max-w-[560px]"
      />
    </section>
  );
}
