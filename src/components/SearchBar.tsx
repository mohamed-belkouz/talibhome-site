"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CITIES, TYPES } from "@/lib/config";
import { useLang } from "@/lib/i18n";
export default function SearchBar() {
  const router = useRouter();
  const { t, cityLabel, typeLabelL } = useLang();
  const [ville, setVille] = useState(""); const [type, setType] = useState("");
  const [budget, setBudget] = useState(""); const [pieces, setPieces] = useState("");
  const go = () => {
    const p = new URLSearchParams();
    if (ville) p.set("ville", ville); if (type) p.set("type", type);
    if (budget) p.set("budget", budget); if (pieces) p.set("pieces", pieces);
    router.push(`/annonces?${p.toString()}`);
  };
  return (
    <div style={{ background: "#fff", borderRadius: 20, padding: 18, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, boxShadow: "0 24px 50px rgba(0,0,0,.25)", color: "#1c2321" }}>
      <div><label className="lbl">{t("search_city")}</label>
        <select className="input" value={ville} onChange={(e) => setVille(e.target.value)}><option value="">{t("search_all_cities")}</option>{CITIES.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}</select></div>
      <div><label className="lbl">{t("search_type")}</label>
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}><option value="">{t("search_all_types")}</option>{TYPES.map((ty) => <option key={ty.value} value={ty.value}>{typeLabelL(ty.value)}</option>)}</select></div>
      <div><label className="lbl">{t("search_budget")}</label>
        <input className="input" type="number" min={0} placeholder={t("search_budget_ph")} value={budget} onChange={(e) => setBudget(e.target.value)} /></div>
      <div><label className="lbl">{t("search_rooms")}</label>
        <select className="input" value={pieces} onChange={(e) => setPieces(e.target.value)}><option value="">{t("search_any")}</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{t("search_rooms_plus", { n })}</option>)}</select></div>
      <div style={{ display: "flex", alignItems: "flex-end" }}><button className="btn btn-gold" style={{ width: "100%", justifyContent: "center", padding: "13px 22px" }} onClick={go}>{t("search_btn")}</button></div>
    </div>
  );
}
