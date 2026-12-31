"use client";
import Gallery from "@/components/Gallery";
import FavButton from "@/components/FavButton";
import PropertyCard from "@/components/PropertyCard";
import { BRAND } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import type { Listing } from "@/lib/types";
export default function DetailContent({ l, similar }: { l: Listing; similar: Listing[] }) {
  const { t, cityLabel, typeLabelL, durationLabel, fmtMADL } = useLang();
  const phone = (l.contact_phone || BRAND.whatsapp).replace(/[^0-9]/g, "");
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent(t("wa_message", { title: l.title, price: fmtMADL(l.price_mad) }))}`;
  const specs: [string, string][] = [
    [t("spec_type"), typeLabelL(l.type)], [t("spec_surface"), `${l.surface} m²`], [t("spec_rooms"), String(l.rooms)],
    [t("spec_bedrooms"), String(l.bedrooms)], [t("spec_bathrooms"), String(l.bathrooms)],
    [t("spec_floor"), l.floor === null ? t("spec_ground") : String(l.floor)],
    [t("spec_furnished"), l.furnished ? t("yes") : t("no")], [t("spec_wifi"), l.wifi ? t("yes_wifi") : t("no")],
    [t("spec_colocation"), l.colocation ? t("accepted") : t("no")], [t("spec_university"), l.university],
    [t("spec_distance"), `${l.distance_km} km`], [t("spec_deposit"), fmtMADL(l.deposit_mad)], [t("spec_duration"), durationLabel(l.duration)],
  ];
  return (
    <div className="wrap" style={{ padding: "36px 18px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 34 }}>
        <div>
          <Gallery images={l.images} title={l.title} />
          <h2 className="serif" style={{ color: "#0b3d2e", marginTop: 34 }}>{t("detail_description")}</h2>
          <p style={{ lineHeight: 1.8, fontSize: 16.5 }}>{l.description}</p>
          <h2 className="serif" style={{ color: "#0b3d2e" }}>{t("detail_features")}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>{l.features.map((f) => <span key={f} className="chip" style={{ padding: "7px 14px", fontSize: 13.5 }}>✓ {f}</span>)}</div>
          <h2 className="serif" style={{ color: "#0b3d2e", marginTop: 34 }}>{t("detail_location")}</h2>
          <p>📍 {l.district}, {cityLabel(l.city)}, {t("detail_morocco")}<br />🎓 {l.university} — {t("detail_at_km", { km: l.distance_km })}</p>
          <a className="btn btn-outline" target="_blank" rel="noopener noreferrer" href={l.latitude && l.longitude ? `https://www.google.com/maps?q=${l.latitude},${l.longitude}` : `https://www.google.com/maps/search/${encodeURIComponent(l.district + " " + l.city + " Maroc")}`}>{t("detail_maps")}</a>
          {l.latitude && l.longitude ? <iframe title={t("detail_map_title")} loading="lazy" style={{ width: "100%", height: 280, border: 0, borderRadius: 16, marginTop: 14 }} src={`https://www.google.com/maps?q=${l.latitude},${l.longitude}&output=embed`} /> : null}
        </div>
        <aside>
          <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 22, padding: 26, position: "sticky", top: 92 }}>
            <span className="chip">{typeLabelL(l.type)}{l.furnished ? ` · ${t("furnished")}` : ""}</span>
            <h1 className="serif" style={{ fontSize: 30, color: "#0b3d2e", margin: "12px 0 4px" }}>{l.title}</h1>
            <p style={{ color: "#6b7280", margin: 0 }}>📍 {l.district}, {cityLabel(l.city)}</p>
            <div className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: "16px 0" }}>{fmtMADL(l.price_mad)}<span style={{ fontSize: 15, color: "#888" }}>{t("detail_per_month")}</span></div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <tbody>{specs.map(([k, v]) => <tr key={k} style={{ borderTop: "1px solid #efe6d2" }}><td style={{ padding: "9px 0", color: "#6b7280" }}>{k}</td><td style={{ padding: "9px 0", textAlign: "end", fontWeight: 600 }}>{v}</td></tr>)}</tbody>
            </table>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn" style={{ width: "100%", justifyContent: "center", background: "#25D366", color: "#06351a", marginTop: 20, fontSize: 16.5 }}>{t("detail_whatsapp")}</a>
            <div style={{ marginTop: 12, display: "flex" }}><FavButton slug={l.slug} /></div>
            <p style={{ fontSize: 12.5, color: "#9ca3af", marginTop: 14 }}>{t("detail_warning")}</p>
          </div>
        </aside>
      </div>
      {similar.length > 0 && <>
        <h2 className="serif" style={{ fontSize: 32, color: "#0b3d2e", marginTop: 56 }}>{t("detail_similar")}</h2>
        <div className="grid-cards">{similar.map((s) => <PropertyCard key={s.id} l={s} />)}</div>
      </>}
    </div>
  );
}
