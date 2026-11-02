import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TickerBanner from "@/components/TickerBanner";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#080A0A] text-[#F5F7F2] overflow-x-hidden selection:bg-[#C6FF4D] selection:text-[#080A0A]">
      {/* FLOATING HEADER NAVIGATION */}
      <Navbar />

      {/* 00 / HERO EXPERIENCE */}
      <Hero />

      {/* INFINITE MARQUEE TICKER */}
      <TickerBanner />

      {/* 01 / ABOUT ME */}
      <AboutSection />

      {/* 02 / SERVICES (WHAT I DO) */}
      <ServicesSection />

      {/* 03 / SELECTED WORK / PORTFOLIO */}
      <PortfolioSection />

      {/* 04 / TESTIMONIALS */}
      <TestimonialsSection />

      {/* 05 / CONTACT & INQUIRY */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
