import { StorePage, storeMetadata } from "../components/stores/StorePage";

export const metadata = storeMetadata("shinjuku");

export default function ShinjukuPage() {
  return <StorePage id="shinjuku" />;
}
