import React from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../../data/portfolioData";
import SpotlightCard from "../ui/spotlight-card";

export default function ServicesSection() {
  return (
    <section className="section-viewport" id="services">
      <div className="section-head-bar">
        <div>
          <span className="section-mono-tag">CAPABILITIES</span>
          <h2 className="section-title">SERVICES & EXPERTISE</h2>
        </div>
        <p className="section-subtext">
          Full-lifecycle digital product development from concept to hyperscale.
        </p>
      </div>

      <div className="services-grid-six">
        {services.map((svc) => {
          const Icon = svc.icon;
          return (
            <SpotlightCard key={svc.number} className="service-editorial-box">
              <div className="svc-top-row">
                <span className="svc-index">{svc.number}</span>
                <div className="svc-icon-pod">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-description">{svc.description}</p>

              <ul className="svc-bullets">
                {svc.features.map((feat) => (
                  <li key={feat}>
                    <span className="bullet-dash">—</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="svc-cta-link">
                <span>Enquire capability</span>
                <ArrowUpRight size={14} />
              </a>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}

