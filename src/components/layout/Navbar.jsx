import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import LiquidButton from "../ui/liquid-button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="frosted-nav">
      <a href="#home" className="brand-lockup" onClick={closeMenu}>
        <div className="brand-symbol">
          <span className="symbol-letter">L</span>
          <div className="symbol-dot" />
        </div>
        <div className="brand-text">
          <span className="brand-name">LUNASOLNEXA</span>
          <span className="brand-sub">TECHNOLOGIES</span>
        </div>
      </a>

      {/* Center Pill: Availability Badge */}
      <div className="availability-badge">
        <span className="pulse-dot">
          <span className="pulse-ring" />
          <span className="pulse-core" />
        </span>
        <span className="availability-text">Available for select projects</span>
      </div>

      {/* Navigation items */}
      <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <a href="#work" onClick={closeMenu} className="nav-item">
          Work
        </a>
        <a href="#services" onClick={closeMenu} className="nav-item">
          Services
        </a>
        <a href="#approach" onClick={closeMenu} className="nav-item">
          Approach
        </a>
        <a href="#about" onClick={closeMenu} className="nav-item">
          About
        </a>
        <a href="#contact" onClick={closeMenu} className="nav-item">
          Contact
        </a>
        <LiquidButton
          href="#contact"
          onClick={closeMenu}
          size="sm"
          fillColor="#d4ff00"
          textColor="#f4f4ef"
          activeTextColor="#0b0c10"
          borderColor="rgba(212, 255, 0, 0.4)"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.07)" }}
          className="font-bold text-xs"
        >
          Let's Talk <ArrowUpRight size={14} />
        </LiquidButton>
      </nav>

      {/* Mobile menu trigger */}
      <button
        className="mobile-trigger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
