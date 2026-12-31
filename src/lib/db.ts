// TALIB HOME — base de données Neon PostgreSQL (propre à TALIB HOME).
// SERVER-ONLY : DATABASE_URL ne doit jamais être exposée au navigateur.
// Supabase ne sert plus qu'à l'authentification (Google/e-mail + rôle admin).
import { neon } from "@neondatabase/serverless";
import type { Listing } from "./types";

export const neonConfigured = Boolean(process.env.DATABASE_URL);

function sql() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL manquante (Neon).");
  return neon(process.env.DATABASE_URL);
}

const COLS =
  "id, slug, title, city, district, university, type, price_mad, surface, rooms, bedrooms, bathrooms, floor, furnished, wifi, colocation, distance_km, deposit_mad, duration, description, features, images, contact_phone, latitude, longitude, owner_id, status, featured, created_at";

function normalize(r: Record<string, unknown>): Listing {
  return {
    ...(r as unknown as Listing),
    price_mad: Number(r.price_mad),
    surface: Number(r.surface),
    rooms: Number(r.rooms),
    bedrooms: Number(r.bedrooms),
    bathrooms: Number(r.bathrooms),
    floor: r.floor === null || r.floor === undefined ? null : Number(r.floor),
    distance_km: Number(r.distance_km),
    deposit_mad: Number(r.deposit_mad),
    latitude: r.latitude === null || r.latitude === undefined ? null : Number(r.latitude),
    longitude: r.longitude === null || r.longitude === undefined ? null : Number(r.longitude),
    features: Array.isArray(r.features) ? (r.features as string[]) : [],
    images: Array.isArray(r.images) && r.images.length ? (r.images as string[]) : ["/images/home-1.webp"],
    created_at: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at ?? ""),
  };
}

export async function dbPublishedListings(): Promise<Listing[]> {
  const rows = await sql().query(
    `select ${COLS} from public.listings where status = 'published' order by featured desc, created_at desc`
  );
  return (rows as Record<string, unknown>[]).map(normalize);
}

export async function dbAllListings(): Promise<Listing[]> {
  const rows = await sql().query(
    `select ${COLS} from public.listings order by created_at desc`
  );
  return (rows as Record<string, unknown>[]).map(normalize);
}

export type ListingInput = Record<string, unknown>;

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) +
  "-" + Date.now().toString(36);

const str = (v: unknown, max = 500) => String(v ?? "").trim().slice(0, max);
const num = (v: unknown, min: number, max: number, dflt = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
};
const strArr = (v: unknown, maxItems = 20) =>
  (Array.isArray(v) ? v : String(v ?? "").split(","))
    .map((s) => String(s).trim().slice(0, 200)).filter(Boolean).slice(0, maxItems);

/** Valide/nettoie une annonce entrante. Lève Error avec message FR si invalide. */
export function sanitizeListing(input: ListingInput, opts: { admin?: boolean } = {}) {
  const title = str(input.title, 160);
  const city = str(input.city, 80);
  const district = str(input.district, 120);
  const description = str(input.description, 5000);
  const price = num(input.price_mad, 0, 100000);
  if (title.length < 5) throw new Error("Titre trop court (5 caractères minimum).");
  if (!city) throw new Error("Ville requise.");
  if (!district) throw new Error("Quartier requis.");
  if (description.length < 10) throw new Error("Description trop courte (10 caractères minimum).");
  if (price < 100) throw new Error("Loyer invalide (100 MAD minimum).");
  const lat = input.latitude === null || input.latitude === "" || input.latitude === undefined ? null : num(input.latitude, -90, 90, NaN);
  const lng = input.longitude === null || input.longitude === "" || input.longitude === undefined ? null : num(input.longitude, -180, 180, NaN);
  if ((lat === null) !== (lng === null) || (lat !== null && (!Number.isFinite(lat) || !Number.isFinite(lng))))
    throw new Error("Coordonnées GPS invalides (latitude et longitude ensemble).");
  const images = strArr(input.images, 10).filter((u) => u.startsWith("/") || u.startsWith("https://"));
  return {
    slug: opts.admin && str(input.slug, 120) ? str(input.slug, 120) : slugify(title),
    title,
    city,
    district,
    university: str(input.university, 160),
    type: ["chambre", "studio", "colocation", "appartement", "maison"].includes(str(input.type))
      ? str(input.type) : "appartement",
    price_mad: Math.round(price),
    surface: Math.round(num(input.surface, 0, 2000)),
    rooms: Math.round(num(input.rooms, 1, 30, 1)),
    bedrooms: Math.round(num(input.bedrooms, 0, 30, 1)),
    bathrooms: Math.round(num(input.bathrooms, 1, 20, 1)),
    floor: input.floor === null || input.floor === "" || input.floor === undefined
      ? null : Math.round(num(input.floor, -2, 60)),
    furnished: Boolean(input.furnished),
    wifi: Boolean(input.wifi),
    colocation: Boolean(input.colocation),
    distance_km: num(input.distance_km, 0, 200),
    deposit_mad: Math.round(num(input.deposit_mad, 0, 100000)),
    duration: str(input.duration, 80) || "Année universitaire",
    description,
    features: strArr(input.features),
    images: images.length ? images : ["/images/home-1.webp"],
    contact_phone: str(input.contact_phone, 30) || null,
    latitude: lat,
    longitude: lng,
    owner_id: str(input.owner_id, 80) || null,
    // Le public dépose toujours en "pending" ; seul l'admin choisit le statut.
    status: opts.admin && input.status === "published" ? "published" : "pending",
    featured: opts.admin ? Boolean(input.featured) : false,
  };
}

export type SanitizedListing = ReturnType<typeof sanitizeListing>;

export async function dbInsertListing(row: SanitizedListing): Promise<Listing> {
  const rows = await sql().query(
    `insert into public.listings
       (slug,title,city,district,university,type,price_mad,surface,rooms,bedrooms,bathrooms,floor,
        furnished,wifi,colocation,distance_km,deposit_mad,duration,description,features,images,
        contact_phone,latitude,longitude,owner_id,status,featured)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26,$27)
     returning ${COLS}`,
    [row.slug, row.title, row.city, row.district, row.university, row.type, row.price_mad,
     row.surface, row.rooms, row.bedrooms, row.bathrooms, row.floor, row.furnished, row.wifi,
     row.colocation, row.distance_km, row.deposit_mad, row.duration, row.description,
     row.features, row.images, row.contact_phone, row.latitude, row.longitude,
     row.owner_id, row.status, row.featured]
  );
  return normalize((rows as Record<string, unknown>[])[0]);
}

export async function dbUpdateListing(id: string, row: SanitizedListing): Promise<Listing | null> {
  const rows = await sql().query(
    `update public.listings set
       title=$2,city=$3,district=$4,university=$5,type=$6,price_mad=$7,surface=$8,rooms=$9,
       bedrooms=$10,bathrooms=$11,floor=$12,furnished=$13,wifi=$14,colocation=$15,
       distance_km=$16,deposit_mad=$17,duration=$18,description=$19,features=$20,images=$21,
       contact_phone=$22,latitude=$23,longitude=$24,status=$25,featured=$26
     where id=$1 returning ${COLS}`,
    [id, row.title, row.city, row.district, row.university, row.type, row.price_mad,
     row.surface, row.rooms, row.bedrooms, row.bathrooms, row.floor, row.furnished, row.wifi,
     row.colocation, row.distance_km, row.deposit_mad, row.duration, row.description,
     row.features, row.images, row.contact_phone, row.latitude, row.longitude,
     row.status, row.featured]
  );
  const r = (rows as Record<string, unknown>[])[0];
  return r ? normalize(r) : null;
}

export async function dbPatchListing(id: string, patch: { status?: string; featured?: boolean }): Promise<Listing | null> {
  const rows = await sql().query(
    `update public.listings set
       status = coalesce($2, status), featured = coalesce($3, featured)
     where id=$1 returning ${COLS}`,
    [id, patch.status ?? null, patch.featured ?? null]
  );
  const r = (rows as Record<string, unknown>[])[0];
  return r ? normalize(r) : null;
}

export async function dbDeleteListing(id: string): Promise<boolean> {
  const rows = await sql().query(
    `delete from public.listings where id=$1 returning id`, [id]
  );
  return (rows as unknown[]).length > 0;
}

/**
 * Vérifie côté serveur qu'un Bearer token Supabase appartient à un admin
 * (profiles.role='admin'). Retourne l'utilisateur ou null.
 */
export async function requireAdmin(req: Request): Promise<{ id: string; email: string } | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!url || !key || !token) return null;
  try {
    const u = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: key, Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!u.ok) return null;
    const user = (await u.json()) as { id?: string; email?: string };
    if (!user.id) return null;
    const p = await fetch(
      `${url}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role`,
      { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: "no-store" }
    );
    if (!p.ok) return null;
    const profiles = (await p.json()) as { role?: string }[];
    if (profiles[0]?.role !== "admin") return null;
    return { id: user.id, email: user.email ?? "" };
  } catch {
    return null;
  }
}
