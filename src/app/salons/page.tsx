import type { Metadata } from "next";
import NichePage from "@/components/NichePage";
import { site } from "@/lib/data";
import { niches } from "@/lib/niches";

const niche = niches.salons;

export const metadata: Metadata = {
  title: niche.metaTitle,
  description: niche.metaDescription,
  alternates: { canonical: "/salons" },
  openGraph: { type: "website", locale: "en_US", url: "/salons", title: niche.metaTitle, description: niche.metaDescription, siteName: site.name },
  twitter: { card: "summary_large_image", title: niche.metaTitle, description: niche.metaDescription },
};

export default function Page() {
  return <NichePage niche={niche} />;
}
