import Link from "next/link";
import { BRAND, CITIES } from "@/lib/config";
export default function Footer() {
  return (
    <footer style={{ background: "#08291f", color: "#e9e2d0", marginTop: 70 }}>
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 34, padding: "48px 18px" }}>
        <div>
          <div className="serif" style={{ fontSize: 28, letterSpacing: 3, color: "#fff" }}>{BRAND.name} <span style={{ color: "#c9a45c" }}>{BRAND.nameAr}</span></div>
          <p style={{ opacity: .85, lineHeight: 1.7 }}>{BRAND.tagline}.<br />{BRAND.taglineAr}</p>
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>Villes</h4>
          {CITIES.slice(0, 6).map((c) => <div key={c}><Link href={`/annonces?ville=${encodeURIComponent(c)}`} style={{ color: "#e9e2d0", textDecoration: "none" }}>Location à {c}</Link></div>)}
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>Liens</h4>
          <div><Link href="/annonces" style={{ color: "#e9e2d0", textDecoration: "none" }}>Toutes les annonces</Link></div>
          <div><Link href="/publier" style={{ color: "#e9e2d0", textDecoration: "none" }}>Déposer une annonce</Link></div>
          <div><Link href="/compte" style={{ color: "#e9e2d0", textDecoration: "none" }}>Mon compte</Link></div>
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>Contact</h4>
          <p>WhatsApp : +{BRAND.whatsapp}</p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.15)", padding: "16px 18px", textAlign: "center", fontSize: 13.5, opacity: .8 }}>
        © 2027 {BRAND.name} — Site par BELKOUZ Mohamed · Les annonces d'exemple sont indicatives.
      </div>
    </footer>
  );
}
