import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DetailContent from "@/components/DetailContent";
import { fetchListing, fetchListings } from "@/lib/data";
import { fmtMAD } from "@/lib/config";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) return {};
  return { title: `${l.title} — ${fmtMAD(l.price_mad)}/mois`, description: l.description.slice(0, 155) };
}
export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = await fetchListing(slug);
  if (!l) notFound();
  const all = await fetchListings();
  const similar = all.filter((x) => x.slug !== l.slug && (x.city === l.city || x.type === l.type)).slice(0, 3);
  return <DetailContent l={l} similar={similar} />;
}
