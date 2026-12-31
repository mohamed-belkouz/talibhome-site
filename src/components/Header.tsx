"use client";
import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/config";
import { useFavorites } from "./FavoritesContext";
import { useAuth } from "./AuthContext";
import { useLang } from "@/lib/i18n";
export default function Header() {
  const { favs } = useFavorites();
  const { user, role } = useAuth();
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [["/", t("nav_home")], ["/annonces", t("nav_listings")], ["/publier", t("nav_publish")], ["/favoris", `${t("nav_favorites")}${favs.length ? ` (${favs.length})` : ""}`], ["/compte", user ? t("nav_account") : t("nav_login")]];
  if (role === "admin") links.push(["/admin", t("nav_admin")]);
  const langBtn = (l: "fr" | "ar", label: string) => (
    <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
      style={{ background: lang === l ? "#c9a45c" : "transparent", color: lang === l ? "#231a05" : "#f6f1e7", border: "1.5px solid #c9a45c", padding: "5px 13px", fontWeight: 700, fontSize: 14, cursor: "pointer", borderRadius: l === "fr" ? "999px 0 0 999px" : "0 999px 999px 0" }}>{label}</button>
  );
  return (
    <header style={{ background: "#08291f", color: "#fff", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", gap: 14 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", textDecoration: "none" }}>
          <img src="/images/logo.svg" alt={BRAND.name} width={40} height={40} />
          <span className="serif" dir="ltr" style={{ fontSize: 26, letterSpacing: 3 }}>{BRAND.name}</span>
        </Link>
        <nav className="hidden md:flex" style={{ gap: 26 }}>
          {links.map(([href, label]) => <Link key={href} href={href} style={{ color: "#f6f1e7", textDecoration: "none", fontWeight: 500 }}>{label}</Link>)}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div dir="ltr" style={{ display: "flex" }} role="group" aria-label="Langue / اللغة">
            {langBtn("fr", "FR")}{langBtn("ar", "عربي")}
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={t("menu")} style={{ background: "none", border: "none", color: "#fff", fontSize: 26, cursor: "pointer" }}>☰</button>
        </div>
      </div>
      {open && <nav className="md:hidden" style={{ padding: "0 18px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} style={{ color: "#f6f1e7", textDecoration: "none" }}>{label}</Link>)}
      </nav>}
    </header>
  );
}
