import type { Metadata } from "next";
export const metadata: Metadata = { title: "Annonces de location étudiant au Maroc", description: "Toutes les chambres, studios et colocations étudiantes à louer au Maroc, près des universités. كراء للطلبة في المغرب.", alternates: { canonical: "/annonces" }, openGraph: { title: "Annonces de location étudiant au Maroc", description: "Chambres, studios et colocations près des universités du Maroc.", url: "/annonces", images: ["/images/home-2.webp"] } };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
