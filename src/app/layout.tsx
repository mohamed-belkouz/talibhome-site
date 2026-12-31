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
  description: "Location étudiant au Maroc : chambres, studios et colocations près des universités de Fès, Casablanca, Rabat, Marrakech, Agadir, Tanger, Meknès et Oujda. كراء للطلبة — سكن الطلبة في المغرب.",
  keywords: ["location étudiant Maroc", "logement étudiant Maroc", "chambre étudiant", "studio étudiant", "colocation étudiant Maroc", "كراء للطلبة", "سكن الطلبة", "chambre étudiant Fès", "colocation Rabat", "studio étudiant Casablanca", "TALIB HOME"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", locale: "fr_MA", alternateLocale: ["ar_MA"], url: SITE_URL, siteName: BRAND.name, title: `${BRAND.name} — Location étudiant au Maroc`, description: BRAND.tagline, images: [{ url: "/images/home-1.webp", alt: "Logement étudiant au Maroc — TALIB HOME" }] },
  twitter: { card: "summary_large_image", title: `${BRAND.name} — Location étudiant au Maroc`, description: BRAND.tagline, images: ["/images/home-1.webp"] },
  category: "Logement étudiant",
  verification: { google: "fjKMXeGzDvz95MPyG4b_7t3dIPZv3AhfxyPp6PxBMz8" },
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
