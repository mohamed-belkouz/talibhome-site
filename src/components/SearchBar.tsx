"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CITIES, TYPES } from "@/lib/config";
export default function SearchBar() {
  const router = useRouter();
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
      <div><label className="lbl">Ville · المدينة</label>
        <select className="input" value={ville} onChange={(e) => setVille(e.target.value)}><option value="">Toutes les villes</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label className="lbl">Type de bien</label>
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}><option value="">Tous types</option>{TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
      <div><label className="lbl">Budget max (MAD/mois)</label>
        <input className="input" type="number" min={0} placeholder="ex : 1500" value={budget} onChange={(e) => setBudget(e.target.value)} /></div>
      <div><label className="lbl">Pièces min.</label>
        <select className="input" value={pieces} onChange={(e) => setPieces(e.target.value)}><option value="">Indifférent</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ pièces</option>)}</select></div>
      <div style={{ display: "flex", alignItems: "flex-end" }}><button className="btn btn-gold" style={{ width: "100%", justifyContent: "center", padding: "13px 22px" }} onClick={go}>🔎 Rechercher</button></div>
    </div>
  );
}
