import React from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import SelectedWorkSection from "./components/sections/SelectedWorkSection";
import ServicesSection from "./components/sections/ServicesSection";
import ApproachSection from "./components/sections/ApproachSection";
import CollaborationSection from "./components/sections/CollaborationSection";
import ContactSection from "./components/sections/ContactSection";
import "./App.css";

export default function App() {
  return (
    <div className="dark-universe">
      {/* Background ambient lighting glows */}
      <div className="ambient-blob blob-lime" />
      <div className="ambient-blob blob-blue" />
      <div className="grid-overlay" />

      {/* Sticky Frosted Header */}
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <HeroSection />

        {/* SELECTED WORK SECTION */}
        <SelectedWorkSection />

        {/* SERVICES SECTION */}
        <ServicesSection />

        {/* APPROACH / PROCESS SECTION */}
        <ApproachSection />

        {/* COLLABORATION BANNER */}
        <CollaborationSection />

        {/* CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
