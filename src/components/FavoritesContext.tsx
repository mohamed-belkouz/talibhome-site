"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
const Ctx = createContext<{ favs: string[]; toggle: (slug: string) => void; isFav: (slug: string) => boolean }>({ favs: [], toggle: () => {}, isFav: () => false });
export const useFavorites = () => useContext(Ctx);
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => { try { setFavs(JSON.parse(localStorage.getItem("talibhome-favs") || "[]")); } catch {} }, []);
  const toggle = (slug: string) => setFavs((f) => { const n = f.includes(slug) ? f.filter((s) => s !== slug) : [...f, slug]; localStorage.setItem("talibhome-favs", JSON.stringify(n)); return n; });
  return <Ctx.Provider value={{ favs, toggle, isFav: (s) => favs.includes(s) }}>{children}</Ctx.Provider>;
}
