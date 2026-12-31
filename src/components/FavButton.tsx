"use client";
import { useFavorites } from "./FavoritesContext";
export default function FavButton({ slug }: { slug: string }) {
  const { toggle, isFav } = useFavorites();
  return <button className="btn btn-outline" onClick={() => toggle(slug)}>{isFav(slug) ? "♥ Dans vos favoris" : "♡ Ajouter aux favoris"}</button>;
}
