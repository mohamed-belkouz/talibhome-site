import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesContext";
import { AuthProvider } from "@/components/AuthContext";
import { BRAND, SITE_URL } from "@/lib/config";
import { LangProvider } from "@/lib/i18n";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${BRAND.name} — Logement étudiant au Maroc`, template: `%s · ${BRAND.name}` },
  description: "Chambres, studios et colocations étudiantes près des universités du Maroc : Fès USMBA FST, Casablanca, Rabat, Marrakech, Agadir, Tanger, Meknès, Oujda. سكن الطلبة في المغرب.",
  keywords: ["logement étudiant maroc", "سكن الطلبة", "chambre étudiant fes", "colocation rabat", "studio étudiant casablanca", "talibhome"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "fr_MA", siteName: BRAND.name, title: `${BRAND.name} — Logement étudiant au Maroc`, description: BRAND.tagline, images: [{ url: "/images/home-1.webp" }] },
  icons: { icon: "/images/logo.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LangProvider><AuthProvider><FavoritesProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </FavoritesProvider></AuthProvider></LangProvider>
      </body>
    </html>
  );
}
