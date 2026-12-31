import HomeContent from "@/components/HomeContent";
import { fetchListings } from "@/lib/data";
export const dynamic = "force-dynamic";
export default async function Home() {
  const listings = await fetchListings();
  return <HomeContent listings={listings} />;
}
