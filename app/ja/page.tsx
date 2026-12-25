import type { Metadata } from "next";
import { JaShell } from "../components/ja/JaUi";
import {
  JaDesigns,
  JaFirstTime,
  JaFlow,
  JaHero,
  JaHomeFaq,
  JaPrice,
  JaStores,
} from "../components/ja/JaHome";

const title =
  "予約不要・当日施術のタトゥースタジオ｜大阪・京都・渋谷・新宿";
const description =
  "予約なしで、当日来店・当日施術。大阪・心斎橋、京都・河原町、渋谷、新宿のタトゥースタジオです。はじめてのワンポイントから和柄まで、サイズ別の明確な料金で相談できます。営業時間は11:00〜21:00。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/ja",
    languages: { ja: "/ja", en: "/", "x-default": "/" },
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ja_JP",
    url: "/ja",
    images: ["/images/work-sakura.webp"],
  },
};

export default function JapanesePage() {
  return (
    <JaShell>
      <JaHero />
      <JaFirstTime />
      <JaPrice />
      <JaDesigns />
      <JaFlow />
      <JaStores />
      <JaHomeFaq />
    </JaShell>
  );
}
