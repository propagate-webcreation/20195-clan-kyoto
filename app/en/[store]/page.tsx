import { StorePage, storeMetadata } from "../../components/stores/StorePage";
import { STORE_IDS } from "../../config/en-stores";
import type { JaStoreId } from "../../config/ja";

type Props = { params: Promise<{ store: JaStoreId }> };

// 4店舗以外の /en/xxx は 404 にする
export const dynamicParams = false;

export function generateStaticParams() {
  return STORE_IDS.map((store) => ({ store }));
}

export async function generateMetadata({ params }: Props) {
  return storeMetadata((await params).store, "en");
}

export default async function EnglishStorePage({ params }: Props) {
  return <StorePage id={(await params).store} lang="en" />;
}
