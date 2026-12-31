import { NextResponse } from "next/server";
import { dbAllListings, dbInsertListing, neonConfigured, requireAdmin, sanitizeListing } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /api/admin/listings — toutes les annonces (admin Supabase uniquement).
export async function GET(req: Request) {
  if (!(await requireAdmin(req)))
    return NextResponse.json({ error: "Accès admin requis." }, { status: 401 });
  if (!neonConfigured)
    return NextResponse.json({ error: "Base de données Neon non configurée (DATABASE_URL)." }, { status: 503 });
  try {
    return NextResponse.json({ listings: await dbAllListings() });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur." }, { status: 500 });
  }
}

// POST /api/admin/listings — création par l'admin (statut au choix).
export async function POST(req: Request) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Accès admin requis." }, { status: 401 });
  if (!neonConfigured)
    return NextResponse.json({ error: "Base de données Neon non configurée (DATABASE_URL)." }, { status: 503 });
  let body: Record<string, unknown>;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: "JSON invalide." }, { status: 400 }); }
  try {
    const row = sanitizeListing({ ...body, owner_id: body.owner_id || admin.id }, { admin: true });
    return NextResponse.json({ ok: true, listing: await dbInsertListing(row) }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur." }, { status: 400 });
  }
}
