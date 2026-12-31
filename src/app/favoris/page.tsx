"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { useFavorites } from "@/components/FavoritesContext";
import { fetchListings } from "@/lib/data";
import type { Listing } from "@/lib/types";
export default function Favoris() {
  const { favs } = useFavorites();
  const [all, setAll] = useState<Listing[]>([]);
  useEffect(() => { fetchListings().then(setAll); }, []);
  const list = all.filter((l) => favs.includes(l.slug));
  return (
    <div className="wrap" style={{ padding: "40px 18px" }}>
      <h1 className="serif" style={{ fontSize: 38, color: "#0b3d2e" }}>♥ Mes favoris</h1>
      {list.length === 0
        ? <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 20 }}><div style={{ fontSize: 44 }}>♡</div><p>Aucun favori pour le moment.</p><Link href="/annonces" className="btn">Voir les annonces</Link></div>
        : <div className="grid-cards">{list.map((l) => <PropertyCard key={l.id} l={l} />)}</div>}
    </div>
  );
}
