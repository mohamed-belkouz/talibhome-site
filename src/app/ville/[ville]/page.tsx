import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PropertyCard from "@/components/PropertyCard";
import { fetchListings } from "@/lib/data";
import { BRAND, CITIES, SITE_URL, UNIVERSITIES, cityFromSlug, citySlug } from "@/lib/config";

export const revalidate = 3600;
export const dynamicParams = false;
export function generateStaticParams() {
  return CITIES.map((c) => ({ ville: citySlug(c) }));
}
export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }): Promise<Metadata> {
  const { ville } = await params;
  const city = cityFromSlug(ville);
  if (!city) return {};
  const title = `Location étudiant à ${city} — chambres, studios et colocations`;
  const description = `Chambres, studios et colocations étudiantes à louer à ${city}, près de ${UNIVERSITIES[city]}. كراء للطلبة في ${city} — سكن الطلبة قرب الجامعة.`;
  return {
    title,
    description: description.slice(0, 300),
    keywords: [`location étudiant ${city}`, `chambre étudiant ${city}`, `studio étudiant ${city}`, `colocation ${city}`, `logement étudiant ${city}`, "كراء للطلبة", "سكن الطلبة"],
    alternates: { canonical: `/ville/${ville}` },
    openGraph: { type: "website", locale: "fr_MA", siteName: BRAND.name, title, description, url: `/ville/${ville}`, images: [{ url: "/images/home-1.webp", alt: `Location étudiant à ${city}` }] },
    twitter: { card: "summary_large_image", title, description, images: ["/images/home-1.webp"] },
  };
}
export default async function VillePage({ params }: { params: Promise<{ ville: string }> }) {
  const { ville } = await params;
  const city = cityFromSlug(ville);
  if (!city) notFound();
  const all = await fetchListings();
  const listings = all.filter((l) => l.city === city);
  const others = CITIES.filter((c) => c !== city);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Location étudiant à ${city}`,
    url: `${SITE_URL}/ville/${ville}`,
    numberOfItems: listings.length,
    itemListElement: listings.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/annonce/${l.slug}`, name: l.title })),
  };
  return (
    <div className="wrap" style={{ padding: "44px 18px 10px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav style={{ fontSize: 14, color: "#6b7280", marginBottom: 14 }}>
        <Link href="/" style={{ color: "#0b3d2e" }}>Accueil</Link> › <Link href="/annonces" style={{ color: "#0b3d2e" }}>Annonces</Link> › {city}
      </nav>
      <h1 className="serif" style={{ fontSize: "clamp(30px,5vw,46px)", color: "#0b3d2e", margin: "0 0 12px", lineHeight: 1.15 }}>
        Location étudiant à {city} — chambres, studios et colocations près des universités
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: "#374151", maxWidth: 820 }}>
        Tu étudies à {city} ({UNIVERSITIES[city]}) et tu cherches un logement étudiant près de ton université ?
        TALIB HOME rassemble les chambres, studios et colocations à louer à {city}, avec loyer en dirhams,
        caution, équipements (meublé, wifi) et contact direct du propriétaire par WhatsApp.
        كراء للطلبة في {city} — سكن الطلبة قرب الجامعة، غرف واستوديوهات وسكن مشترك.
      </p>
      <p style={{ color: "#6b7280" }}>
        {listings.length} annonce{listings.length > 1 ? "s" : ""} à {city} ·{" "}
        <Link href={`/annonces?ville=${encodeURIComponent(city)}`} style={{ color: "#0b3d2e", fontWeight: 600 }}>filtrer les annonces de {city}</Link> ·{" "}
        <Link href="/publier" style={{ color: "#0b3d2e", fontWeight: 600 }}>publier une annonce à {city}</Link>
      </p>
      {listings.length ? (
        <div className="grid-cards" style={{ marginTop: 22 }}>{listings.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
      ) : (
        <div style={{ background: "#fffdf8", border: "1px solid #e7dfca", borderRadius: 18, padding: 28, marginTop: 22 }}>
          <p style={{ margin: 0, lineHeight: 1.7 }}>
            Aucune annonce publiée à {city} pour le moment. Les nouvelles annonces arrivent chaque semaine —
            consulte <Link href="/annonces" style={{ color: "#0b3d2e", fontWeight: 600 }}>toutes les annonces étudiantes au Maroc</Link>,
            ou si tu es propriétaire à {city}, <Link href="/publier" style={{ color: "#0b3d2e", fontWeight: 600 }}>publie ton annonce gratuitement</Link>.
          </p>
        </div>
      )}
      <h2 className="serif" style={{ fontSize: 28, color: "#0b3d2e", marginTop: 48 }}>Location étudiant dans les autres villes universitaires</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {others.map((c) => (
          <Link key={c} href={`/ville/${citySlug(c)}`} className="btn btn-outline" style={{ padding: "8px 16px" }}>📍 {c}</Link>
        ))}
      </div>
    </div>
  );
}
