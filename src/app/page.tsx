import HomeContent from "@/components/HomeContent";
import { fetchListings } from "@/lib/data";
import { BRAND, SITE_URL } from "@/lib/config";
export const dynamic = "force-dynamic";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: BRAND.name, description: BRAND.tagline, inLanguage: ["fr-MA", "ar-MA"], potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/annonces?ville={ville}`, "query-input": "required name=ville" } },
    { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: BRAND.name, url: SITE_URL, logo: `${SITE_URL}/images/logo.svg`, description: BRAND.tagline, areaServed: "MA", contactPoint: { "@type": "ContactPoint", telephone: `+${BRAND.whatsapp}`, contactType: "customer service", availableLanguage: ["French", "Arabic"] } },
  ],
};
export default async function Home() {
  const listings = await fetchListings();
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><HomeContent listings={listings} /></>);
}
