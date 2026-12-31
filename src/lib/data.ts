import { seedListings } from "./seed";
import type { Listing } from "./types";

// Annonces publiées depuis Neon (base propre à TALIB HOME).
// Côté serveur : requête Neon directe. Côté navigateur : GET /api/listings.
// Fallback : seed local si Neon non configuré ou vide. Supabase = auth uniquement.
export async function fetchListings(): Promise<Listing[]> {
  if (typeof window !== "undefined") {
    try {
      const r = await fetch("/api/listings", { cache: "no-store" });
      if (!r.ok) return seedListings;
      const j = (await r.json()) as { listings?: Listing[] };
      return j.listings?.length ? j.listings : seedListings;
    } catch {
      return seedListings;
    }
  }
  if (!process.env.DATABASE_URL) return seedListings;
  try {
    const { dbPublishedListings } = await import("./db");
    const listings = await dbPublishedListings();
    return listings.length ? listings : seedListings;
  } catch {
    return seedListings;
  }
}

export async function fetchListing(slug: string): Promise<Listing | null> {
  const all = await fetchListings();
  return all.find((l) => l.slug === slug) ?? null;
}
