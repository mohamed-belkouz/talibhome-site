import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DetailContent from "@/components/DetailContent";
import { fetchListing, fetchListings } from "@/lib/data";
import { BRAND, SITE_URL, fmtMAD, typeLabel } from "@/lib/config";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) return {};
  const desc = `${typeLabel(l.type)} étudiant à ${l.city} (${l.district}), près de ${l.university}. ${fmtMAD(l.price_mad)}/mois. ${l.description}`.slice(0, 160);
  return { title: `${l.title} — ${fmtMAD(l.price_mad)}/mois`, description: desc, alternates: { canonical: `/annonce/${l.slug}` }, openGraph: { type: "website", title: l.title, description: desc, url: `/annonce/${l.slug}`, images: l.images?.length ? l.images : ["/images/home-1.webp"] }, twitter: { card: "summary_large_image", title: l.title, description: desc, images: l.images?.length ? [l.images[0]] : ["/images/home-1.webp"] } };
}
export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) notFound();
  const all = await fetchListings();
  const similar = all.filter((x) => x.slug !== l.slug && (x.city === l.city || x.type === l.type)).slice(0, 3);
  const jsonLd = { "@context": "https://schema.org", "@type": "RealEstateListing", name: l.title, description: l.description, url: `${SITE_URL}/annonce/${l.slug}`, image: (l.images ?? []).map((i) => i.startsWith("http") ? i : `${SITE_URL}${i}`), datePosted: l.created_at, offers: { "@type": "Offer", price: l.price_mad, priceCurrency: "MAD", availability: "https://schema.org/InStock", businessFunction: "http://purl.org/goodrelations/v1#LeaseOut" }, address: { "@type": "PostalAddress", addressLocality: l.city, addressRegion: l.district, addressCountry: "MA" }, ...(l.latitude != null && l.longitude != null ? { geo: { "@type": "GeoCoordinates", latitude: l.latitude, longitude: l.longitude } } : {}), provider: { "@type": "Organization", name: BRAND.name, url: SITE_URL } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><DetailContent l={l} similar={similar} /></>);
}
