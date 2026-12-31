"use client";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import { CITIES } from "@/lib/config";
import { useLang } from "@/lib/i18n";
import type { Listing } from "@/lib/types";
export default function HomeContent({ listings }: { listings: Listing[] }) {
  const { t, cityLabel } = useLang();
  const featured = listings.filter((l) => l.featured).slice(0, 6);
  const latest = listings.slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ padding: "74px 18px 64px", position: "relative", zIndex: 1 }}>
          <h1 className="serif" style={{ fontSize: "clamp(38px,6vw,64px)", lineHeight: 1.12, margin: "14px 0" }}>{t("hero_title_1")}<br />{t("hero_title_2")}</h1>
          <p style={{ fontSize: 18, opacity: .9, maxWidth: 620, lineHeight: 1.65 }}>{t("hero_text")}</p>
          <div style={{ marginTop: 30 }}><SearchBar /></div>
          <div style={{ display: "flex", gap: 34, marginTop: 36, flexWrap: "wrap" }}>
            {[[`${listings.length}+`, t("stat_listings")], [`${CITIES.length}`, t("stat_cities")], ["100%", t("stat_direct")]].map(([n, l]) => (
              <div key={l}><div className="serif" style={{ fontSize: 32, color: "#c9a45c" }}>{n}</div><div style={{ opacity: .85 }}>{l}</div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" style={{ padding: "54px 18px 10px" }}>
        <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: "0 0 6px" }}>{t("home_featured")}</h2>
        <p style={{ color: "#6b7280", marginTop: 0 }}>{t("home_featured_sub")}</p>
        <div className="grid-cards">{featured.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
      </section>
      <section className="wrap" style={{ padding: "44px 18px 10px" }}>
        <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e" }}>{t("home_by_city")}</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {CITIES.map((c) => <Link key={c} href={`/annonces?ville=${encodeURIComponent(c)}`} className="btn btn-outline" style={{ padding: "10px 20px" }}>📍 {cityLabel(c)}</Link>)}
        </div>
      </section>
      <section className="wrap" style={{ padding: "44px 18px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <h2 className="serif" style={{ fontSize: 34, color: "#0b3d2e", margin: 0 }}>{t("home_latest")}</h2>
          <Link href="/annonces" className="btn">{t("see_all")}</Link>
        </div>
        <div className="grid-cards" style={{ marginTop: 22 }}>{latest.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
      </section>
      <section className="wrap" style={{ padding: "54px 18px 0" }}>
        <div style={{ background: "#0b3d2e", color: "#fff", borderRadius: 26, padding: "42px 34px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h2 className="serif" style={{ margin: 0, fontSize: 32 }}>{t("home_owner_title")}</h2>
            <p style={{ opacity: .9, marginBottom: 0 }}>{t("home_owner_text")}</p>
          </div>
          <Link href="/publier" className="btn btn-gold" style={{ fontSize: 17 }}>{t("nav_publish")}</Link>
        </div>
      </section>
    </>
  );
}
