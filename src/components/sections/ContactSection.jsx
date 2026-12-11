import React from "react";
import { ArrowUpRight, Globe, Linkedin, Instagram } from "lucide-react";
import CopyPill from "../ui/copy-pill";
import LiquidButton from "../ui/liquid-button";

export default function ContactSection() {
  return (
    <section className="section-viewport" id="contact">
      <div className="contact-editorial-grid">
        <div className="contact-left-col">
          <span className="section-mono-tag">LET'S CONNECT</span>
          <h2 className="contact-headline">
            Let's Build Something <span className="text-electric-lime">Exceptional</span> Together.
          </h2>
          <p className="contact-sub">
            Have an ambitious idea, redesign in mind, or need dedicated product engineering? Let’s schedule a brief introductory discovery session.
          </p>

          {/* Direct email interactive box */}
          <div className="email-copy-slate">
            <span className="email-mono">contact@lunasolnexa.in</span>
            <div className="email-actions">
              <CopyPill text="contact@lunasolnexa.in" label="Copy" copiedLabel="Copied!" />
              <LiquidButton
                href="mailto:contact@lunasolnexa.in"
                size="sm"
                fillColor="#0b0c10"
                textColor="#0b0c10"
                activeTextColor="#d4ff00"
                borderColor="#d4ff00"
                style={{ backgroundColor: "#d4ff00", color: "#0b0c10" }}
                className="font-bold text-xs shadow-[0_4px_14px_rgba(212,255,0,0.2)]"
              >
                Send Email <ArrowUpRight size={14} />
              </LiquidButton>
            </div>
          </div>
        </div>

        <div className="contact-links-col">
          <span className="channels-title">NETWORK & SOCIALS</span>

          <div className="channel-cards">
            <a
              href="https://lunasolnexa.in/"
              target="_blank"
              rel="noreferrer"
              className="channel-card"
            >
              <div className="channel-icon">
                <Globe size={18} />
              </div>
              <div className="channel-meta">
                <span className="channel-name">Official Domain</span>
                <span className="channel-handle">lunasolnexa.in</span>
              </div>
              <ArrowUpRight size={16} className="channel-arrow" />
            </a>

            <a
              href="https://www.linkedin.com/company/lunasolnexa-technologies/"
              target="_blank"
              rel="noreferrer"
              className="channel-card"
            >
              <div className="channel-icon">
                <Linkedin size={18} />
              </div>
              <div className="channel-meta">
                <span className="channel-name">LinkedIn</span>
                <span className="channel-handle">company/lunasolnexa-technologies</span>
              </div>
              <ArrowUpRight size={16} className="channel-arrow" />
            </a>

            <a
              href="https://www.instagram.com/lunasolnexa.tech/"
              target="_blank"
              rel="noreferrer"
              className="channel-card"
            >
              <div className="channel-icon">
                <Instagram size={18} />
              </div>
              <div className="channel-meta">
                <span className="channel-name">Instagram</span>
                <span className="channel-handle">@lunasolnexa.tech</span>
              </div>
              <ArrowUpRight size={16} className="channel-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
