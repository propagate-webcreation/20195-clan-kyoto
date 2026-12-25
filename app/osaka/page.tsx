import { StorePage, storeMetadata } from "../components/stores/StorePage";

export const metadata = storeMetadata("osaka");

export default function OsakaPage() {
  return <StorePage id="osaka" />;
}
