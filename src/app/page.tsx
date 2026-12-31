import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import { fetchListings } from "@/lib/data";
import { BRAND, CITIES } from "@/lib/config";
export const dynamic = "force-dynamic";
export default async function Home() {
  const listings = await fetchListings();
  const featured = listings.filter((l) => l.featured).slice(0, 6);
  const latest = listings.slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ padding: "74px 18px 64px", position: "relative", zIndex: 1 }}>
          <p style={{ color: "#c9a45c", fontWeight: 700, letterSpacing: 2, margin: 0 }}>سكن الطلبة · LOGEMENT ÉTUDIANT AU MAROC</p>
          <h1 className="serif" style={{ fontSize: "clamp(38px,6vw,64px)", lineHeight: 1.12, margin: "14px 0" }}>Trouvez ton logement<br />étudiant au Maroc.</h1>
          <p style={{ fontSize: 18, opacity: .9, maxWidth: 620, lineHeight: 1.65 }}>Chambres, studios et colocations près des universités : Fès (USMBA/FST), Casablanca, Rabat, Marrakech, Agadir, Tanger, Meknès, Oujda. Budget étudiant, wifi, contact WhatsApp direct.</p>
          <div style={{ marginTop: 30 }}><SearchBar /></div>
          <div style={{ display: "flex", gap: 34, marginTop: 36, flexWrap: "wrap" }}>
            {[[`${listings.length}+`, "annonces"], [`${CITIES.length}`, "villes"], ["100%", "contact direct"]].map(([n, l]) => (
              <div key={l}><div className="serif" style={{ fontSize: 32, color: "#c9a45c" }}>{n}</div><div style={{ opacity: .85 }}>{l}</div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" style={{ padding: "54px 18px 10px" }}>
        <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: "0 0 6px" }}>★ Annonces à la une</h2>
        <p style={{ color: "#6b7280", marginTop: 0 }}>Sélection {BRAND.name} — {BRAND.nameAr} كيختار ليك الأفضل</p>
        <div className="grid-cards">{featured.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
      </section>
      <section className="wrap" style={{ padding: "44px 18px 10px" }}>
        <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e" }}>Explorer par ville</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {CITIES.map((c) => <Link key={c} href={`/annonces?ville=${encodeURIComponent(c)}`} className="btn btn-outline" style={{ padding: "10px 20px" }}>📍 {c}</Link>)}
        </div>
      </section>
      <section className="wrap" style={{ padding: "44px 18px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: 0 }}>Dernières annonces</h2>
          <Link href="/annonces" className="btn">Tout voir →</Link>
        </div>
        <div className="grid-cards" style={{ marginTop: 22 }}>{latest.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
      </section>
      <section className="wrap" style={{ padding: "54px 18px 0" }}>
        <div style={{ background: "#0b3d2e", color: "#fff", borderRadius: 26, padding: "42px 34px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h2 className="serif" style={{ margin: 0, fontSize: 32 }}>Vous louez aux étudiants ? كتكري للطلبة؟</h2>
            <p style={{ opacity: .9, marginBottom: 0 }}>Déposez votre chambre, studio ou colocation gratuitement, vérification puis publication.</p>
          </div>
          <Link href="/publier" className="btn btn-gold" style={{ fontSize: 17 }}>Déposer une annonce</Link>
        </div>
      </section>
    </>
  );
}
