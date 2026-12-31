"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/components/AuthContext";
import { CITIES, TYPES, fmtMAD } from "@/lib/config";
import type { Listing } from "@/lib/types";
const empty = { title: "", city: "Casablanca", district: "", type: "appartement", price_mad: 3000, surface: 80, rooms: 3, bedrooms: 2, bathrooms: 1, furnished: false, wifi: true, colocation: false, university: "", distance_km: 1, deposit_mad: 0, duration: "Année universitaire", description: "", features: "", contact_phone: "", latitude: "", longitude: "", featured: false, status: "published" };
export default function Admin() {
  const { user, role, loading } = useAuth();
  const [list, setList] = useState<Listing[]>([]);
  const [f, setF] = useState<any>(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [msg, setMsg] = useState("");
  const sb = getSupabase(); // Supabase : auth + upload photo uniquement. Annonces : Neon via API.
  const authHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const { data } = (await sb?.auth.getSession()) ?? { data: { session: null } };
    const token = data.session?.access_token;
    return token ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } : { "Content-Type": "application/json" };
  }, [sb]);
  const load = useCallback(async () => {
    const r = await fetch("/api/admin/listings", { headers: await authHeaders(), cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setMsg("❌ " + (j.error || "Chargement impossible.")); return; }
    setList((j.listings as Listing[]) || []);
  }, [authHeaders]);
  useEffect(() => { if (role === "admin") load(); }, [role, load]);
  if (loading) return <div className="wrap" style={{ padding: 44 }}>Chargement…</div>;
  if (!supabaseConfigured) return <div className="wrap" style={{ padding: 44 }}><h1 className="serif">Admin</h1><p>Connectez Supabase Auth + Neon DATABASE_URL (voir README) pour gérer les annonces.</p></div>;
  if (!user || role !== "admin") return <div className="wrap" style={{ padding: 44 }}><h1 className="serif">Admin</h1><p>⛔ Accès réservé à l'administrateur. <Link href="/compte">Se connecter</Link></p></div>;
  const set = (k: string, v: any) => setF({ ...f, [k]: v });
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const row = { ...f, price_mad: Number(f.price_mad), distance_km: Number(f.distance_km), deposit_mad: Number(f.deposit_mad), surface: Number(f.surface), rooms: Number(f.rooms), bedrooms: Number(f.bedrooms), bathrooms: Number(f.bathrooms),
      features: String(f.features).split(",").map((s: string) => s.trim()).filter(Boolean),
      contact_phone: f.contact_phone || null, latitude: f.latitude === "" || f.latitude == null ? null : Number(f.latitude), longitude: f.longitude === "" || f.longitude == null ? null : Number(f.longitude), images: imageUrl ? [imageUrl] : ["/images/home-1.webp"] };
    const headers = await authHeaders();
    const r = editId
      ? await fetch(`/api/admin/listings/${editId}`, { method: "PATCH", headers, body: JSON.stringify(row) })
      : await fetch("/api/admin/listings", { method: "POST", headers, body: JSON.stringify({ ...row, owner_id: user.id }) });
    const j = await r.json().catch(() => ({}));
    setMsg(r.ok ? (editId ? "✅ Annonce modifiée." : "✅ Annonce ajoutée.") : "❌ " + (j.error || "Erreur serveur."));
    setF(empty); setEditId(null); setImageUrl(""); load();
  };
  const upload = async (file: File) => {
    if (!sb) return;
    const path = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const { error } = await sb.storage.from("listing-images").upload(path, file);
    if (error) { setMsg("❌ Upload : " + error.message); return; }
    setImageUrl(sb.storage.from("listing-images").getPublicUrl(path).data.publicUrl);
    setMsg("✅ Image téléversée.");
  };
  const act = async (id: string, patch: object) => {
    const r = await fetch(`/api/admin/listings/${id}`, { method: "PATCH", headers: await authHeaders(), body: JSON.stringify(patch) });
    if (!r.ok) { const j = await r.json().catch(() => ({})); setMsg("❌ " + (j.error || "Erreur serveur.")); }
    load();
  };
  const del = async (id: string) => {
    if (!confirm("Supprimer cette annonce ?")) return;
    const r = await fetch(`/api/admin/listings/${id}`, { method: "DELETE", headers: await authHeaders() });
    if (!r.ok) { const j = await r.json().catch(() => ({})); setMsg("❌ " + (j.error || "Erreur serveur.")); }
    load();
  };
  return (
    <div className="wrap" style={{ padding: "40px 18px" }}>
      <h1 className="serif" style={{ fontSize: 36, color: "#0b3d2e" }}>Admin — Annonces ({list.length})</h1>
      {msg && <p style={{ fontWeight: 700 }}>{msg}</p>}
      <form onSubmit={save} style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 20, padding: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14, marginBottom: 30 }}>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Titre *</label><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} /></div>
        <div><label className="lbl">Ville</label><select className="input" value={f.city} onChange={(e) => set("city", e.target.value)}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="lbl">Quartier</label><input className="input" value={f.district} onChange={(e) => set("district", e.target.value)} /></div>
        <div><label className="lbl">Type</label><select className="input" value={f.type} onChange={(e) => set("type", e.target.value)}>{TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div><label className="lbl">Prix MAD/mois</label><input className="input" type="number" value={f.price_mad} onChange={(e) => set("price_mad", e.target.value)} /></div>
        <div><label className="lbl">Surface m²</label><input className="input" type="number" value={f.surface} onChange={(e) => set("surface", e.target.value)} /></div>
        <div><label className="lbl">Pièces</label><input className="input" type="number" value={f.rooms} onChange={(e) => set("rooms", e.target.value)} /></div>
        <div><label className="lbl">Chambres</label><input className="input" type="number" value={f.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} /></div>
        <div><label className="lbl">SDB</label><input className="input" type="number" value={f.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} /></div>
        <div><label className="lbl">Latitude GPS</label><input className="input" type="number" step="any" value={f.latitude ?? ""} onChange={(e) => set("latitude", e.target.value)} /></div>
        <div><label className="lbl">Longitude GPS</label><input className="input" type="number" step="any" value={f.longitude ?? ""} onChange={(e) => set("longitude", e.target.value)} /></div>
        <div><label className="lbl">WhatsApp</label><input className="input" value={f.contact_phone} onChange={(e) => set("contact_phone", e.target.value)} /></div>
        <div><label className="lbl">Statut</label><select className="input" value={f.status} onChange={(e) => set("status", e.target.value)}><option value="published">Publiée</option><option value="pending">En attente</option></select></div>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={f.furnished} onChange={(e) => set("furnished", e.target.checked)} /> Meublé</label>
        <div><label className="lbl">Université</label><input className="input" value={f.university} onChange={(e) => set("university", e.target.value)} /></div>
        <div><label className="lbl">Distance km</label><input className="input" type="number" step="0.1" value={f.distance_km} onChange={(e) => set("distance_km", e.target.value)} /></div>
        <div><label className="lbl">Caution MAD</label><input className="input" type="number" value={f.deposit_mad} onChange={(e) => set("deposit_mad", e.target.value)} /></div>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={f.wifi} onChange={(e) => set("wifi", e.target.checked)} /> Wifi</label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={f.colocation} onChange={(e) => set("colocation", e.target.checked)} /> Colocation</label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}><input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> À la une ★</label>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Équipements (virgules)</label><input className="input" value={f.features} onChange={(e) => set("features", e.target.value)} /></div>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Description</label><textarea className="input" rows={4} value={f.description} onChange={(e) => set("description", e.target.value)} /></div>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Photo du bien (upload)</label>
          <input className="input" type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          {imageUrl && <img src={imageUrl} alt="" style={{ width: 180, borderRadius: 12, marginTop: 10 }} />}</div>
        <div style={{ gridColumn: "1/-1", display: "flex", gap: 12 }}>
          <button className="btn btn-gold">{editId ? "Enregistrer" : "Ajouter l'annonce"}</button>
          {editId && <button type="button" className="btn btn-outline" onClick={() => { setF(empty); setEditId(null); }}>Annuler</button>}
        </div>
      </form>
      <div style={{ display: "grid", gap: 12 }}>
        {list.map((l) => (
          <div key={l.id} style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 16, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div><strong>{l.title}</strong><br /><span style={{ color: "#6b7280", fontSize: 14 }}>{l.city} · {fmtMAD(l.price_mad)}/mois · {l.status === "published" ? "✅ publiée" : "⏳ en attente"}{l.featured ? " · ★" : ""}</span></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {l.status === "pending" && <button className="btn" style={{ padding: "8px 16px" }} onClick={() => act(l.id, { status: "published" })}>Publier</button>}
              <button className="btn btn-outline" style={{ padding: "8px 16px" }} onClick={() => { setF({ ...l, features: l.features.join(", "), contact_phone: l.contact_phone || "" }); setEditId(l.id); setImageUrl(l.images[0] || ""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Modifier</button>
              <button className="btn" style={{ padding: "8px 16px", background: "#8b2e2e" }} onClick={() => del(l.id)}>Supprimer</button>
            </div>
          </div>
        ))}
        {list.length === 0 && <p>Aucune annonce en base Neon — lancez neon/seed.sql ou ajoutez-en une ci-dessus.</p>}
      </div>
    </div>
  );
}
