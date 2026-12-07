// 冬キャンペーン（先方の画像そのまま）。ヒーローの直下に、チラシ風の枠で大きく置く。
//
// 【表示期間】最終日（この日の終わりまで出す）。日本時間。先方から日にちの指定があれば、ここだけ書き換える。
//   先方は「1月まで」と話している → 1月31日が最終日。次の日の 0:00（日本時間）から自動で出なくなる。
//   リクエストのたびに今の日時で判定する（app/page.tsx は searchParams を読むので動的に描画され、
//   ビルド時の日付で固まらない）。出なくなったあとにコードを消す必要はない。
const LAST_DISPLAY_DATE_JST = "2027-01-31";

const DISPLAY_END_AT = new Date(`${LAST_DISPLAY_DATE_JST}T23:59:59.999+09:00`).getTime();

export function WinterCampaign() {
  if (Date.now() > DISPLAY_END_AT) return null;

  return (
    <section
      id="winter-campaign"
      aria-label="Winter Campaign"
      className="relative overflow-hidden bg-[#0a0a0a] px-5 py-[88px] sm:px-8 md:py-24"
    >
      {/* 背景：チラシの後ろに赤い光（暗い背景のなかで浮かせる） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(200,16,46,0.30),rgba(10,10,10,0)_100%)]"
      />
      {/* 上下の細い赤い線（節の区切り） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c8102e] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c8102e] to-transparent"
      />

      {/* チラシの枠：紙の白い縁・影・赤い光。画像そのものは加工しない */}
      <figure className="relative mx-auto w-full max-w-[420px] md:max-w-[600px]">
        <div className="bg-[#f3efe6] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.7),0_0_110px_rgba(200,16,46,0.38)] md:p-4">
          {/* 先方の画像をそのまま出す（加工・再圧縮しないため next/image は使わない） */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/winter-campaign.jpg"
            alt="Winter Campaign: Group discount, 3 or more people get 10% off at all locations (Tokyo, Osaka, Kyoto)"
            width={1086}
            height={1448}
            loading="lazy"
            className="block h-auto w-full"
          />
        </div>
      </figure>
    </section>
  );
}
