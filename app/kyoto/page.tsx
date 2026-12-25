import { StorePage, storeMetadata } from "../components/stores/StorePage";

export const metadata = storeMetadata("kyoto");

export default function KyotoPage() {
  return <StorePage id="kyoto" />;
}
