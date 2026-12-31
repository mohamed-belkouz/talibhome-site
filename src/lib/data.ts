import { getSupabase } from "./supabase";
import { seedListings } from "./seed";
import type { Listing } from "./types";

// Lit les annonces publiées depuis Supabase si configuré, sinon seed local.
export async function fetchListings(): Promise<Listing[]> {
  const sb = getSupabase();
  if (!sb) return seedListings;
  try {
    const { data, error } = await sb.from("listings").select("*").eq("status", "published").order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return seedListings;
    return data as Listing[];
  } catch { return seedListings; }
}
export async function fetchListing(slug: string): Promise<Listing | null> {
  const all = await fetchListings();
  return all.find((l) => l.slug === slug) ?? null;
}
