import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/config";
export default function manifest(): MetadataRoute.Manifest {
  return { name: `${BRAND.name} — Logement étudiant au Maroc`, short_name: BRAND.name, description: BRAND.tagline, start_url: "/", display: "standalone", background_color: "#08291f", theme_color: "#0b3d2e", lang: "fr", icons: [{ src: "/images/logo.svg", sizes: "any", type: "image/svg+xml" }] };
}
