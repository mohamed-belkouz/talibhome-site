"use client";
import { useFavorites } from "./FavoritesContext";
import { useLang } from "@/lib/i18n";
export default function FavButton({ slug }: { slug: string }) {
  const { toggle, isFav } = useFavorites();
  const { t } = useLang();
  return <button className="btn btn-outline" onClick={() => toggle(slug)}>{isFav(slug) ? t("fav_in") : t("fav_add")}</button>;
}
