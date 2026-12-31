"use client";
import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/config";
import { useFavorites } from "./FavoritesContext";
import { useAuth } from "./AuthContext";
export default function Header() {
  const { favs } = useFavorites();
  const { user, role } = useAuth();
  const [open, setOpen] = useState(false);
  const links = [["/", "Accueil"], ["/annonces", "Annonces"], ["/publier", "Déposer une annonce"], ["/favoris", `Favoris${favs.length ? ` (${favs.length})` : ""}`], ["/compte", user ? "Mon compte" : "Se connecter"]];
  if (role === "admin") links.push(["/admin", "Admin"]);
  return (
    <header style={{ background: "#08291f", color: "#fff", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", textDecoration: "none" }}>
          <img src="/images/logo.svg" alt={BRAND.name} width={40} height={40} />
          <span className="serif" style={{ fontSize: 26, letterSpacing: 3 }}>{BRAND.name}</span>
          <span style={{ color: "#c9a45c", fontSize: 20 }}>{BRAND.nameAr}</span>
        </Link>
        <nav className="hidden md:flex" style={{ gap: 26 }}>
          {links.map(([href, label]) => <Link key={href} href={href} style={{ color: "#f6f1e7", textDecoration: "none", fontWeight: 500 }}>{label}</Link>)}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" style={{ background: "none", border: "none", color: "#fff", fontSize: 26, cursor: "pointer" }}>☰</button>
      </div>
      {open && <nav className="md:hidden" style={{ padding: "0 18px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} style={{ color: "#f6f1e7", textDecoration: "none" }}>{label}</Link>)}
      </nav>}
    </header>
  );
}
