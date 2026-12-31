"use client";
import { useState } from "react";
import { CITIES, TYPES, UNIVERSITIES } from "@/lib/config";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/components/AuthContext";
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
export default function Publier() {
  const { user } = useAuth();
  const [f, setF] = useState({ title: "", city: "Casablanca", district: "", type: "appartement", price: "", surface: "", rooms: "3", bedrooms: "2", bathrooms: "1", furnished: false, wifi: true, colocation: false, university: "", distance: "", deposit: "", duration: "Année universitaire", description: "", features: "", phone: "", latitude: "", longitude: "" });
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k: string, v: string | boolean) => setF({ ...f, [k]: v });
  const [gpsMsg, setGpsMsg] = useState("");
  const useGps = () => {
    if (!navigator.geolocation) { setGpsMsg("GPS non disponible sur cet appareil."); return; }
    setGpsMsg("Recherche de votre position…");
    navigator.geolocation.getCurrentPosition(
      (pos) => { setF((old) => ({ ...old, latitude: pos.coords.latitude.toFixed(6), longitude: pos.coords.longitude.toFixed(6) })); setGpsMsg("✅ Position GPS enregistrée."); },
      () => setGpsMsg("❌ Position refusée. Autorisez la localisation ou saisissez les coordonnées manuellement."),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    const row = {
      slug: slugify(f.title), title: f.title, city: f.city, district: f.district, type: f.type,
      price_mad: Number(f.price), surface: Number(f.surface), rooms: Number(f.rooms),
      bedrooms: Number(f.bedrooms), bathrooms: Number(f.bathrooms), furnished: f.furnished,
      university: f.university, wifi: f.wifi, colocation: f.colocation, distance_km: Number(f.distance || 0), deposit_mad: Number(f.deposit || 0), duration: f.duration, description: f.description, features: f.features.split(",").map((s) => s.trim()).filter(Boolean),
      images: ["/images/home-1.webp"], contact_phone: f.phone || null, latitude: f.latitude ? Number(f.latitude) : null, longitude: f.longitude ? Number(f.longitude) : null,
      status: "pending", featured: false, owner_id: user?.id ?? null,
    };
    const sb = getSupabase();
    if (!sb) {
      const old = JSON.parse(localStorage.getItem("talibhome-pending") || "[]");
      localStorage.setItem("talibhome-pending", JSON.stringify([...old, row]));
      setMsg("✅ Annonce enregistrée localement (base de données pas encore connectée). Elle sera envoyée après configuration Supabase.");
    } else {
      const { error } = await sb.from("listings").insert(row);
      setMsg(error ? "❌ Erreur : " + error.message : "✅ Merci ! Votre annonce est en attente de vérification, elle sera publiée après validation par l'équipe.");
    }
    setBusy(false);
  };
  return (
    <div className="wrap" style={{ padding: "40px 18px", maxWidth: 820 }}>
      <h1 className="serif" style={{ fontSize: 38, color: "#0b3d2e", marginBottom: 4 }}>Déposer une annonce</h1>
      <p style={{ color: "#6b7280" }}>عندك غرفة ولا استوديو للكراء للطلبة؟ عمر هاد الاستمارة وغادي نراجعو الإعلان قبل النشر.{!supabaseConfigured && " (Mode démo : base de données non connectée.)"}</p>
      <form onSubmit={submit} style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 22, padding: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Titre de l'annonce *</label><input className="input" required value={f.title} onChange={(e) => set("title", e.target.value)} placeholder="ex : Appartement lumineux au Maârif" /></div>
        <div><label className="lbl">Ville *</label><select className="input" value={f.city} onChange={(e) => set("city", e.target.value)}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="lbl">Quartier *</label><input className="input" required value={f.district} onChange={(e) => set("district", e.target.value)} /></div>
        <div><label className="lbl">Type *</label><select className="input" value={f.type} onChange={(e) => set("type", e.target.value)}>{TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div><label className="lbl">Loyer (MAD/mois) *</label><input className="input" required type="number" min={100} value={f.price} onChange={(e) => set("price", e.target.value)} /></div>
        <div><label className="lbl">Surface (m²) *</label><input className="input" required type="number" min={10} value={f.surface} onChange={(e) => set("surface", e.target.value)} /></div>
        <div><label className="lbl">Pièces</label><input className="input" type="number" min={1} value={f.rooms} onChange={(e) => set("rooms", e.target.value)} /></div>
        <div><label className="lbl">Chambres</label><input className="input" type="number" min={0} value={f.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} /></div>
        <div><label className="lbl">Salles de bain</label><input className="input" type="number" min={1} value={f.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} /></div>
        <div><label className="lbl">Téléphone / WhatsApp</label><input className="input" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="06 XX XX XX XX" /></div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}><input type="checkbox" checked={f.furnished} onChange={(e) => set("furnished", e.target.checked)} /> Meublé</label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}><input type="checkbox" checked={f.wifi} onChange={(e) => set("wifi", e.target.checked)} /> 📶 Wifi</label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}><input type="checkbox" checked={f.colocation} onChange={(e) => set("colocation", e.target.checked)} /> 👥 Colocation acceptée</label>
        <div><label className="lbl">Université proche</label><input className="input" list="universities" value={f.university} onChange={(e) => set("university", e.target.value)} placeholder={UNIVERSITIES[f.city] || "ex : USMBA — FST Fès"} /><datalist id="universities">{Object.values(UNIVERSITIES).map((u) => <option key={u} value={u} />)}</datalist></div>
        <div><label className="lbl">Distance université (km)</label><input className="input" type="number" step="0.1" value={f.distance} onChange={(e) => set("distance", e.target.value)} /></div>
        <div><label className="lbl">Caution (MAD)</label><input className="input" type="number" value={f.deposit} onChange={(e) => set("deposit", e.target.value)} /></div>
        <div><label className="lbl">Durée</label><select className="input" value={f.duration} onChange={(e) => set("duration", e.target.value)}><option>Année universitaire</option><option>Semestre ou année</option><option>Flexible</option></select></div>
        <div style={{ gridColumn: "1/-1", background: "#f7f3ea", border: "1px solid #e7ddcb", borderRadius: 16, padding: 16 }}>
          <label className="lbl">📍 Localisation GPS du logement</label>
          <p style={{ color: "#6b7280", margin: "4px 0 12px" }}>Si vous êtes dans le logement, cliquez pour enregistrer sa position exacte. Sinon, collez les coordonnées depuis Google Maps.</p>
          <button type="button" className="btn btn-outline" onClick={useGps}>📍 Utiliser ma position GPS</button>
          {gpsMsg && <span style={{ marginLeft: 12, fontWeight: 600 }}>{gpsMsg}</span>}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginTop: 12 }}>
            <div><label className="lbl">Latitude</label><input className="input" type="number" step="any" value={f.latitude} onChange={(e) => set("latitude", e.target.value)} placeholder="34.033100" /></div>
            <div><label className="lbl">Longitude</label><input className="input" type="number" step="any" value={f.longitude} onChange={(e) => set("longitude", e.target.value)} placeholder="-5.000300" /></div>
          </div>
          {f.latitude && f.longitude && <p style={{ marginTop: 10 }}><a target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps?q=${f.latitude},${f.longitude}`}>Vérifier sur Google Maps ↗</a></p>}
        </div>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Équipements (séparés par des virgules)</label><input className="input" value={f.features} onChange={(e) => set("features", e.target.value)} placeholder="Ascenseur, Balcon, Parking, Climatisation" /></div>
        <div style={{ gridColumn: "1/-1" }}><label className="lbl">Description *</label><textarea className="input" required rows={5} value={f.description} onChange={(e) => set("description", e.target.value)} /></div>
        <div style={{ gridColumn: "1/-1" }}>
          <button className="btn btn-gold" disabled={busy} style={{ fontSize: 16.5 }}>{busy ? "Envoi…" : "Envoyer l'annonce"}</button>
          {msg && <p style={{ marginTop: 14, fontWeight: 600 }}>{msg}</p>}
        </div>
      </form>
    </div>
  );
}
