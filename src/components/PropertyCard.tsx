"use client";
import Link from "next/link";
import type { Listing } from "@/lib/types";
import { useFavorites } from "./FavoritesContext";
import { useLang } from "@/lib/i18n";
export default function PropertyCard({ l }: { l: Listing }) {
  const { toggle, isFav } = useFavorites();
  const { t, cityLabel, typeLabelL, fmtMADL } = useLang();
  return (
    <article className="card">
      <div style={{ position: "relative" }}>
        <Link href={`/annonce/${l.slug}`}><img src={l.images[0]} alt={l.title} style={{ width: "100%", height: 210, objectFit: "cover", display: "block" }} /></Link>
        <button onClick={() => toggle(l.slug)} aria-label={t("favorite")} style={{ position: "absolute", top: 12, insetInlineEnd: 12, background: "rgba(255,255,255,.92)", border: "none", borderRadius: 999, width: 40, height: 40, fontSize: 19, cursor: "pointer", color: isFav(l.slug) ? "#c0392b" : "#888" }}>{isFav(l.slug) ? "♥" : "♡"}</button>
        {l.featured && <span className="chip" style={{ position: "absolute", top: 12, insetInlineStart: 12, background: "#c9a45c", color: "#231a05" }}>{t("featured")}</span>}
      </div>
      <div style={{ padding: "16px 18px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
          <strong className="serif" style={{ fontSize: 21, color: "#0b3d2e" }}>{fmtMADL(l.price_mad)}<span style={{ fontSize: 13, color: "#777" }}>{t("per_month")}</span></strong>
          <span className="chip">{typeLabelL(l.type)}</span>
        </div>
        <Link href={`/annonce/${l.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
          <h3 style={{ margin: "8px 0 4px", fontSize: 17.5 }}>{l.title}</h3>
        </Link>
        <p style={{ margin: 0, color: "#6b7280", fontSize: 14 }}>📍 {l.district}, {cityLabel(l.city)} · {t("card_distance", { km: l.distance_km })}</p>
        <p style={{ margin: "10px 0 0", fontSize: 14, color: "#374151" }}>{t("card_bedrooms", { n: l.bedrooms })} · 📐 {l.surface} m²{l.furnished ? ` · ${t("furnished")}` : ""}{l.wifi ? ` · ${t("wifi")}` : ""}{l.colocation ? ` · ${t("colocation")}` : ""}</p>
      </div>
    </article>
  );
}
