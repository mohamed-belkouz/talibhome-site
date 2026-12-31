import type { MetadataRoute } from "next";
import { fetchListings } from "@/lib/data";
import { CITIES, SITE_URL, citySlug } from "@/lib/config";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await fetchListings();
  return [
    { url: SITE_URL, priority: 1, changeFrequency: "daily" },
    { url: `${SITE_URL}/annonces`, priority: .9, changeFrequency: "daily" },
    { url: `${SITE_URL}/publier`, priority: .6, changeFrequency: "monthly" },
    ...CITIES.map((c) => ({ url: `${SITE_URL}/ville/${citySlug(c)}`, priority: .85, changeFrequency: "weekly" as const })),
    ...listings.map((l) => ({ url: `${SITE_URL}/annonce/${l.slug}`, priority: .8, changeFrequency: "weekly" as const, lastModified: l.created_at ? new Date(l.created_at) : undefined })),
  ];
}
