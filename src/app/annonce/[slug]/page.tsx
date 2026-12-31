import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import FavButton from "@/components/FavButton";
import PropertyCard from "@/components/PropertyCard";
import { fetchListing, fetchListings } from "@/lib/data";
import { BRAND, fmtMAD, typeLabel } from "@/lib/config";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) return {};
  return { title: `${l.title} — ${fmtMAD(l.price_mad)}/mois`, description: l.description.slice(0, 155) };
}
export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) notFound();
  const all = await fetchListings();
  const similar = all.filter((x) => x.slug !== l.slug && (x.city === l.city || x.type === l.type)).slice(0, 3);
  const phone = (l.contact_phone || BRAND.whatsapp).replace(/[^0-9]/g, "");
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent(`Salam, je suis intéressé par l'annonce « ${l.title} » (${fmtMAD(l.price_mad)}/mois) sur ${BRAND.name}. Est-elle toujours disponible ?`)}`;
  const specs: [string, string][] = [
    ["Type", typeLabel(l.type)], ["Surface", `${l.surface} m²`], ["Pièces", String(l.rooms)],
    ["Chambres", String(l.bedrooms)], ["Salles de bain", String(l.bathrooms)],
    ["Étage", l.floor === null ? "Rez-de-chaussée / maison" : String(l.floor)],
    ["Meublé", l.furnished ? "Oui" : "Non"], ["Wifi", l.wifi ? "Oui 📶" : "Non"], ["Colocation", l.colocation ? "Acceptée 👥" : "Non"], ["Université", l.university], ["Distance université", `${l.distance_km} km`], ["Caution", fmtMAD(l.deposit_mad)], ["Durée", l.duration],
  ];
  return (
    <div className="wrap" style={{ padding: "36px 18px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 34 }}>
        <div>
          <Gallery images={l.images} title={l.title} />
          <h2 className="serif" style={{ color: "#0b3d2e", marginTop: 34 }}>Description</h2>
          <p style={{ lineHeight: 1.8, fontSize: 16.5 }}>{l.description}</p>
          <h2 className="serif" style={{ color: "#0b3d2e" }}>Équipements & services</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>{l.features.map((f) => <span key={f} className="chip" style={{ padding: "7px 14px", fontSize: 13.5 }}>✓ {f}</span>)}</div>
          <h2 className="serif" style={{ color: "#0b3d2e", marginTop: 34 }}>Localisation</h2>
          <p>📍 {l.district}, {l.city}, Maroc<br />🎓 {l.university} — à {l.distance_km} km</p>
          <a className="btn btn-outline" target="_blank" rel="noopener noreferrer" href={l.latitude && l.longitude ? `https://www.google.com/maps?q=${l.latitude},${l.longitude}` : `https://www.google.com/maps/search/${encodeURIComponent(l.district + " " + l.city + " Maroc")}`}>Voir sur Google Maps ↗</a>
          {l.latitude && l.longitude ? <iframe title="Carte GPS" loading="lazy" style={{ width: "100%", height: 280, border: 0, borderRadius: 16, marginTop: 14 }} src={`https://www.google.com/maps?q=${l.latitude},${l.longitude}&output=embed`} /> : null}
        </div>
        <aside>
          <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 22, padding: 26, position: "sticky", top: 92 }}>
            <span className="chip">{typeLabel(l.type)}{l.furnished ? " · Meublé" : ""}</span>
            <h1 className="serif" style={{ fontSize: 30, color: "#0b3d2e", margin: "12px 0 4px" }}>{l.title}</h1>
            <p style={{ color: "#6b7280", margin: 0 }}>📍 {l.district}, {l.city}</p>
            <div className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: "16px 0" }}>{fmtMAD(l.price_mad)}<span style={{ fontSize: 15, color: "#888" }}> / mois</span></div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <tbody>{specs.map(([k, v]) => <tr key={k} style={{ borderTop: "1px solid #efe6d2" }}><td style={{ padding: "9px 0", color: "#6b7280" }}>{k}</td><td style={{ padding: "9px 0", textAlign: "end", fontWeight: 600 }}>{v}</td></tr>)}</tbody>
            </table>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn" style={{ width: "100%", justifyContent: "center", background: "#25D366", color: "#06351a", marginTop: 20, fontSize: 16.5 }}>💬 Contacter sur WhatsApp</a>
            <div style={{ marginTop: 12, display: "flex" }}><FavButton slug={l.slug} /></div>
            <p style={{ fontSize: 12.5, color: "#9ca3af", marginTop: 14 }}>Ne payez jamais d'avance sans visiter le bien et signer un contrat de bail.</p>
          </div>
        </aside>
      </div>
      {similar.length > 0 && <>
        <h2 className="serif" style={{ fontSize: 32, color: "#0b3d2e", marginTop: 56 }}>Biens similaires</h2>
        <div className="grid-cards">{similar.map((s) => <PropertyCard key={s.id} l={s} />)}</div>
      </>}
    </div>
  );
}
