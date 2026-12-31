import type { MetadataRoute } from "next";
import { fetchListings } from "@/lib/data";
import { SITE_URL } from "@/lib/config";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await fetchListings();
  return [
    { url: SITE_URL, priority: 1 }, { url: `${SITE_URL}/annonces`, priority: .9 },
    { url: `${SITE_URL}/publier`, priority: .6 },
    ...listings.map((l) => ({ url: `${SITE_URL}/annonce/${l.slug}`, priority: .8 })),
  ];
}
