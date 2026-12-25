import { StorePage, storeMetadata } from "../components/stores/StorePage";

export const metadata = storeMetadata("shibuya");

export default function ShibuyaPage() {
  return <StorePage id="shibuya" />;
}
