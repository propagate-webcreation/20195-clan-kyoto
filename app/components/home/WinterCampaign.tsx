// 冬キャンペーン（先方の画像そのまま）。
// 2027年2月1日 0:00（日本時間）以降は表示しない。リクエストのたびに今の日時で判定する
// （app/page.tsx は searchParams を読むので動的に描画される。ビルド時の日付で固まらない）。
const CAMPAIGN_END_AT = new Date("2027-02-01T00:00:00+09:00").getTime();

export function WinterCampaign() {
  if (Date.now() >= CAMPAIGN_END_AT) return null;

  return (
    <section
      id="winter-campaign"
      aria-label="Winter Campaign"
      // 高さは画面の幅で決める（スマホ 幅×1.5 を 520〜680px／PC 幅×0.56 を 560〜900px）。
      // 画面が低いときは画像が切れないよう、画面の高さ（svh＝スクロールで変わらない値）を上限にする。
      // 上の padding はヘッダーの高さ（スマホ 88px／PC 100px）。
      className="box-border h-[min(clamp(520px,150vw,680px),100svh)] bg-[#0a0a0a] px-3 pb-3 pt-[92px] md:h-[min(clamp(560px,56vw,900px),100svh)] md:pt-[104px]"
    >
      <div className="relative h-full w-full">
        {/* 先方の画像をそのまま出す（加工・再圧縮しないため next/image は使わない） */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/winter-campaign.jpg"
          alt="Winter Campaign: Group discount, 3 or more people get 10% off at all locations (Tokyo, Osaka, Kyoto)"
          width={1086}
          height={1448}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    </section>
  );
}
