"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import { fetchListings } from "@/lib/data";
import { CITIES, TYPES } from "@/lib/config";
import type { Listing } from "@/lib/types";
import { useLang } from "@/lib/i18n";
function Inner() {
  const { t, cityLabel, typeLabelL } = useLang();
  const sp = useSearchParams();
  const [all, setAll] = useState<Listing[]>([]);
  const [ville, setVille] = useState(sp.get("ville") || "");
  const [type, setType] = useState(sp.get("type") || "");
  const [budget, setBudget] = useState(sp.get("budget") || "");
  const [pieces, setPieces] = useState(sp.get("pieces") || "");
  const [meuble, setMeuble] = useState(false); const [wifi, setWifi] = useState(false); const [colo, setColo] = useState(false);
  const [sort, setSort] = useState("recent");
  useEffect(() => { fetchListings().then(setAll); }, []);
  const results = useMemo(() => {
    let r = all.filter((l) =>
      (!ville || l.city === ville) && (!type || l.type === type) &&
      (!budget || l.price_mad <= Number(budget)) && (!pieces || l.rooms >= Number(pieces)) &&
      (!meuble || l.furnished) && (!wifi || l.wifi) && (!colo || l.colocation));
    if (sort === "prix-asc") r = [...r].sort((a, b) => a.price_mad - b.price_mad);
    if (sort === "prix-desc") r = [...r].sort((a, b) => b.price_mad - a.price_mad);
    if (sort === "surface") r = [...r].sort((a, b) => b.surface - a.surface);
    return r;
  }, [all, ville, type, budget, pieces, meuble, wifi, colo, sort]);
  return (
    <div className="wrap" style={{ padding: "40px 18px" }}>
      <h1 className="serif" style={{ fontSize: 38, color: "#0b3d2e", margin: "0 0 4px" }}>{t("listings_title")}</h1>
      <p style={{ color: "#6b7280" }}>{ville ? t("listings_count_in", { n: results.length, city: cityLabel(ville) }) : t("listings_count_ma", { n: results.length })}</p>
      <div style={{ background: "#fff", border: "1px solid #e7ddcb", borderRadius: 18, padding: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, margin: "18px 0 26px" }}>
        <div><label className="lbl">{t("filter_city")}</label><select className="input" value={ville} onChange={(e) => setVille(e.target.value)}><option value="">{t("filter_all_f")}</option>{CITIES.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}</select></div>
        <div><label className="lbl">{t("filter_type")}</label><select className="input" value={type} onChange={(e) => setType(e.target.value)}><option value="">{t("filter_all_m")}</option>{TYPES.map((ty) => <option key={ty.value} value={ty.value}>{typeLabelL(ty.value)}</option>)}</select></div>
        <div><label className="lbl">{t("filter_budget")}</label><input className="input" type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="1500" /></div>
        <div><label className="lbl">{t("filter_rooms")}</label><select className="input" value={pieces} onChange={(e) => setPieces(e.target.value)}><option value="">—</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select></div>
        <div><label className="lbl">{t("filter_sort")}</label><select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recent">{t("sort_recent")}</option><option value="prix-asc">{t("sort_price_asc")}</option><option value="prix-desc">{t("sort_price_desc")}</option><option value="surface">{t("sort_surface")}</option></select></div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, paddingTop: 26 }}>
          <input type="checkbox" checked={meuble} onChange={(e) => setMeuble(e.target.checked)} /> {t("furnished")}</label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, paddingTop: 26 }}><input type="checkbox" checked={wifi} onChange={(e) => setWifi(e.target.checked)} /> {t("wifi")}</label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, paddingTop: 26 }}><input type="checkbox" checked={colo} onChange={(e) => setColo(e.target.checked)} /> {t("colocation")}</label>
      </div>
      {results.length === 0
        ? <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 20 }}><div style={{ fontSize: 44 }}>🏠</div><p>{t("listings_empty")}</p></div>
        : <div className="grid-cards">{results.map((l) => <PropertyCard key={l.id} l={l} />)}</div>}
    </div>
  );
}
function Loading() { const { t } = useLang(); return <div className="wrap" style={{ padding: 40 }}>{t("loading")}</div>; }
export default function Annonces() { return <Suspense fallback={<Loading />}><Inner /></Suspense>; }
