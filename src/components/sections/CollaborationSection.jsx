import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { collaborationPartners } from "../../data/portfolioData";
import LiquidButton from "../ui/liquid-button";

export default function CollaborationSection() {
  return (
    <section className="section-viewport" id="about">
      <div className="collaboration-slate">
        <div className="collab-glass-card">
          <span className="section-mono-tag text-electric-lime">GROW TOGETHER</span>
          <h2 className="collab-title">
            Great products happen through{" "}
            <span className="text-electric-lime">collaboration.</span>
          </h2>
          <p className="collab-intro">
            Lunasolnexa Technologies bridges the gap between high-level creative vision and enterprise engineering. We partner with founders, venture studios, and scaling product teams worldwide.
          </p>

          <div className="collab-partners-grid">
            {collaborationPartners.map((partner) => (
              <div key={partner} className="partner-item">
                <CheckCircle2 size={16} className="text-electric-lime" />
                <span>{partner}</span>
              </div>
            ))}
          </div>

          <div className="collab-action-row">
            <LiquidButton
              href="#contact"
              size="lg"
              fillColor="#0b0c10"
              textColor="#0b0c10"
              activeTextColor="#d4ff00"
              borderColor="#d4ff00"
              style={{ backgroundColor: "#d4ff00", color: "#0b0c10" }}
              className="font-bold shadow-[0_10px_28px_rgba(212,255,0,0.22)]"
            >
              Start a conversation <ArrowRight size={16} />
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
}
