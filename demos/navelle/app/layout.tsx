import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileStickyBar from '@/components/MobileStickyBar';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Navelle Salon | Demo salon website by Shah Hussain",
  description: "A demo website for a made-up women's beauty salon in Lahore, with bridal packages, a gallery and booking.",
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%230A2540'/%3E%3Ctext x='32' y='44' font-size='36' text-anchor='middle' font-family='serif' font-weight='700' fill='%23D4AF37'%3EN%3C/text%3E%3C/svg%3E" },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="flex flex-col min-h-screen antialiased selection:bg-[#D4AF37]/30 selection:text-[#4A1525]">
        <div dir="ltr" style={{ background: '#101413', color: '#f5f7f2', fontSize: 13, lineHeight: '18px', padding: '9px 16px', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          Demo design by Shah Hussain. This salon is made up.{' '}
          <a href="/salons#contact" style={{ color: '#c6ff4d', textDecoration: 'underline', textUnderlineOffset: 3, whiteSpace: 'nowrap' }}>Get one like it</a>
        </div>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileStickyBar />
      </body>
    </html>
  );
}
