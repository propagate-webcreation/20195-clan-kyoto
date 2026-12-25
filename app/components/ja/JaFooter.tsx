import Link from "next/link";
import { JA_STORES } from "../../config/ja";
import { JA_NAVIGATION } from "../../config/ja-navigation";

export function JaFooter() {
  return (
    <footer
      lang="ja"
      className="bg-[#0f1a30] font-[family-name:var(--font-jp)] text-white"
    >
      <div className="site-width grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <p className="text-[18px] font-bold leading-snug md:text-[22px]">
            WALK-IN TATTOO STUDIO JAPAN
          </p>
          <p className="mt-4 max-w-[28em] text-[14px] leading-[1.9] text-white/80 md:text-[15px]">
            予約不要、当日来店・当日施術のタトゥースタジオ。大阪・京都・渋谷・新宿。
          </p>
        </div>
        <nav aria-label="店舗">
          <ul>
            {JA_STORES.map((store) => (
              <li key={store.id}>
                <Link
                  href={`/${store.id}`}
                  className="inline-flex min-h-11 items-center text-[15px] hover:underline"
                >
                  {store.label}（{store.area}）
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="ページ内のご案内">
          <ul>
            {JA_NAVIGATION.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-[15px] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="site-width border-t border-white/15 py-6 text-[14px] text-white/70">
        © 2026 WALK-IN TATTOO STUDIO JAPAN
      </p>
    </footer>
  );
}
