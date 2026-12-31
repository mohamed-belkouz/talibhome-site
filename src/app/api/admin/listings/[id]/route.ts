import { NextResponse } from "next/server";
import {
  dbDeleteListing, dbPatchListing, dbUpdateListing,
  neonConfigured, requireAdmin, sanitizeListing,
} from "@/lib/db";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

// PATCH /api/admin/listings/[id] — édition complète, ou patch {status}/{featured}.
export async function PATCH(req: Request, ctx: Ctx) {
  if (!(await requireAdmin(req)))
    return NextResponse.json({ error: "Accès admin requis." }, { status: 401 });
  if (!neonConfigured)
    return NextResponse.json({ error: "Base de données Neon non configurée (DATABASE_URL)." }, { status: 503 });
  const { id } = await ctx.params;
  let body: Record<string, unknown>;
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: "JSON invalide." }, { status: 400 }); }
  try {
    const keys = Object.keys(body);
    const isPatch = keys.length > 0 && keys.every((k) => k === "status" || k === "featured");
    const listing = isPatch
      ? await dbPatchListing(id, {
          status: body.status === "published" || body.status === "pending" ? body.status : undefined,
          featured: typeof body.featured === "boolean" ? body.featured : undefined,
        })
      : await dbUpdateListing(id, sanitizeListing(body, { admin: true }));
    if (!listing) return NextResponse.json({ error: "Annonce introuvable." }, { status: 404 });
    return NextResponse.json({ ok: true, listing });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur." }, { status: 400 });
  }
}

// DELETE /api/admin/listings/[id]
export async function DELETE(req: Request, ctx: Ctx) {
  if (!(await requireAdmin(req)))
    return NextResponse.json({ error: "Accès admin requis." }, { status: 401 });
  if (!neonConfigured)
    return NextResponse.json({ error: "Base de données Neon non configurée (DATABASE_URL)." }, { status: 503 });
  const { id } = await ctx.params;
  try {
    const ok = await dbDeleteListing(id);
    if (!ok) return NextResponse.json({ error: "Annonce introuvable." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Erreur serveur." }, { status: 500 });
  }
}
