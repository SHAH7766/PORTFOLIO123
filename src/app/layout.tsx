import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shah Hussain — Freelance Web Developer",
  description:
    "I build modern, responsive, and high-performance websites that help businesses establish a powerful online presence. Specializing in custom web development, Next.js, and website redesigns.",
  keywords: [
    "Shah Hussain",
    "Freelance Web Developer",
    "Web Developer",
    "Frontend Developer",
    "Next.js Developer",
    "Custom Website Development",
    "Website Redesign",
    "React Developer",
    "Lahore Pakistan",
    "Remote Web Developer"
  ],
  authors: [{ name: "Shah Hussain" }],
  creator: "Shah Hussain",
  metadataBase: new URL("https://shahhussain.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shahhussain.dev",
    title: "Shah Hussain — Freelance Web Developer",
    description:
      "I build modern, responsive, and high-performance websites that help businesses establish a powerful online presence.",
    siteName: "Shah Hussain Portfolio",
    images: [
      {
        url: "/shah-hussain.png",
        width: 1200,
        height: 630,
        alt: "Shah Hussain — Freelance Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shah Hussain — Freelance Web Developer",
    description:
      "I build modern, responsive, and high-performance websites that help businesses establish a powerful online presence.",
    creator: "@shahhussain",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-[#080A0A] text-[#F5F7F2] antialiased selection:bg-[#C6FF4D] selection:text-[#080A0A]">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
