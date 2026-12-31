"use client";
import Link from "next/link";
import { BRAND, CITIES } from "@/lib/config";
import { useLang } from "@/lib/i18n";
export default function Footer() {
  const { t, cityLabel } = useLang();
  return (
    <footer style={{ background: "#08291f", color: "#e9e2d0", marginTop: 70 }}>
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 34, padding: "48px 18px" }}>
        <div>
          <div className="serif" dir="ltr" style={{ fontSize: 28, letterSpacing: 3, color: "#fff", textAlign: "start" }}>{BRAND.name}</div>
          <p style={{ opacity: .85, lineHeight: 1.7 }}>{t("tagline")}.</p>
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>{t("footer_cities")}</h4>
          {CITIES.slice(0, 6).map((c) => <div key={c}><Link href={`/annonces?ville=${encodeURIComponent(c)}`} style={{ color: "#e9e2d0", textDecoration: "none" }}>{t("footer_rent_in", { city: cityLabel(c) })}</Link></div>)}
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>{t("footer_links")}</h4>
          <div><Link href="/annonces" style={{ color: "#e9e2d0", textDecoration: "none" }}>{t("footer_all")}</Link></div>
          <div><Link href="/publier" style={{ color: "#e9e2d0", textDecoration: "none" }}>{t("nav_publish")}</Link></div>
          <div><Link href="/compte" style={{ color: "#e9e2d0", textDecoration: "none" }}>{t("nav_account")}</Link></div>
        </div>
        <div>
          <h4 style={{ color: "#c9a45c" }}>{t("footer_contact")}</h4>
          <p>WhatsApp : <span dir="ltr">+{BRAND.whatsapp}</span></p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.15)", padding: "16px 18px", textAlign: "center", fontSize: 13.5, opacity: .8 }}>
        {t("footer_rights")}
      </div>
    </footer>
  );
}
