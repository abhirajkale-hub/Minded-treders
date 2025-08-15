import { useState, useEffect } from "react";

import Hero from "./components/Hero";
import Achievements from "./components/Achievements";
import Propfirms from "./components/Propfirms";
import Partnership from "./components/Partnership";
import Community from "./components/Community";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [copiedCoupon, setCopiedCoupon] = useState("");

  const stats = {
    earned: 250000,
    subscribers: 45000,
    firms: 12,
    traders: 1200,
  };

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "achievements", label: "Achievements" },
    { id: "propfirms", label: "Prop Firms" },
    { id: "consultation", label: "Consultation" },
    { id: "business", label: "Partnership" },
    { id: "social", label: "Community" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const copyCoupon = (coupon: string) => {
    navigator.clipboard.writeText(coupon);
    setCopiedCoupon(coupon);
    setTimeout(() => setCopiedCoupon(""), 2000);
  };

  useEffect(() => {
    // Intersection Observer for active section
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Notifications Container */}
      <div
        role="region"
        aria-label="Notifications (F8)"
        tabIndex={-1}
        style={{ pointerEvents: "none" }}
      >
        <ol
          tabIndex={-1}
          className="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]"
        ></ol>
      </div>

      {/* Notifications alt */}
      <section
        aria-label="Notifications alt+T"
        tabIndex={-1}
        aria-live="polite"
        aria-relevant="additions text"
        aria-atomic="false"
      ></section>

      {/* Fixed Header */}
      <Header
        navItems={navItems}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <Hero stats={stats} scrollToSection={scrollToSection} />

      {/* Achievements Section */}
      <Achievements />

      {/* PropFirms Section */}
      <Propfirms copiedCoupon={copiedCoupon} copyCoupon={copyCoupon} />

      {/* Consultation and Business Sections */}
      <Partnership />

      {/* Social Section */}
      <Community />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
