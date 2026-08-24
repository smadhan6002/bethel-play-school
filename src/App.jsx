import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { BranchProvider } from "./context/BranchContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import FloatingSocialButtons from "./components/FloatingSocialButtons";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Gallery from "./pages/Gallery";

import Admissions from "./pages/Admissions";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import "./styles/index.css";

// Global reveal observer that re-attaches on every route change
function RevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const els = document.querySelectorAll(".reveal:not(.visible)");
      if (!els.length) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px 50px 0px" }
      );
      els.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, 60);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BranchProvider>
        <BrowserRouter>
          <ScrollToTop />
          <RevealObserver />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />

          <FloatingSocialButtons />
        </BrowserRouter>
      </BranchProvider>
    </ThemeProvider>
  );
}
