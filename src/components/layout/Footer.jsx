import React from "react";

export default function Footer() {
  return (
    <footer className="editorial-footer">
      <div className="footer-top-row">
        <div className="footer-brand">
          <span className="brand-bold">LUNASOLNEXA</span>
          <span className="brand-dot-lime">·</span>
          <span className="brand-faint">TECHNOLOGIES</span>
        </div>

        <div className="footer-tagline">
          Designing digital experiences with clarity.
        </div>

        <a href="#home" className="footer-back-top">
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom-row">
        <span>
          © {new Date().getFullYear()} Lunasolnexa Technologies. All rights reserved.
        </span>
        <span className="footer-time-zone">
          Global Studio · IST & UTC Operations
        </span>
      </div>
    </footer>
  );
}

