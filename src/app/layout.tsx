import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { site } from "@/lib/data";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.fullName, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", url: "/", title: site.title, description: site.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#080a0a", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  image: `${site.url}/portrait.jpg`,
  jobTitle: "Freelance web developer",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: "University of Management and Technology, Lahore",
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bg text-text antialiased">
        <a href="#main" className="btn btn-lime fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
        <ClickSpark sparkColor={["#c6ff4d", "#f5f7f2"]} sparkRadius={26} sparkSize={11}>{children}</ClickSpark>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
