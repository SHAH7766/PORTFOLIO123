import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router basename="/demo/ivorelle">
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#29231F] font-sans antialiased">
        <div dir="ltr" style={{ background: '#101413', color: '#f5f7f2', fontSize: 13, lineHeight: '18px', padding: '9px 16px', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          Demo design by Shah Hussain. This salon is made up.{' '}
          <a href="/salons#contact" style={{ color: '#c6ff4d', textDecoration: 'underline', textUnderlineOffset: 3, whiteSpace: 'nowrap' }}>Get one like it</a>
        </div>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
