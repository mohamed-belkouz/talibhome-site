import { NextResponse } from "next/server";
import { dbInsertListing, dbPublishedListings, neonConfigured, sanitizeListing } from "@/lib/db";
import { seedListings } from "@/lib/seed";

export const dynamic = "force-dynamic";

// GET /api/listings — annonces publiées (Neon), fallback seed si Neon non configuré.
export async function GET() {
  if (!neonConfigured) return NextResponse.json({ listings: seedListings, source: "seed" });
  try {
    const listings = await dbPublishedListings();
    return NextResponse.json({ listings: listings.length ? listings : seedListings, source: "neon" });
  } catch (e) {
    return NextResponse.json({ listings: seedListings, source: "seed", error: String(e) });
  }
}

// POST /api/listings — dépôt public d'annonce, toujours en statut "pending".
export async function POST(req: Request) {
  if (!neonConfigured)
    return NextResponse.json({ error: "Base de données Neon non configurée (DATABASE_URL)." }, { status: 503 });
  let body: Record<string, unknown>;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: "JSON invalide." }, { status: 400 }); }
  try {
    const row = sanitizeListing(body, { admin: false });
    const listing = await dbInsertListing(row);
    return NextResponse.json({ ok: true, listing }, { status: 201 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erreur serveur.";
    const status = /requis|invalide|court/.test(msg) ? 400 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
