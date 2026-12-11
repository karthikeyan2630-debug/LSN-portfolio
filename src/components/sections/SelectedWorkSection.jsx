import React from "react";
import { ArrowRight, ArrowUpRight, TrendingUp, Activity, ShoppingBag } from "lucide-react";
import { selectedProjects } from "../../data/portfolioData";
import TiltCard from "../ui/tilt-card";
import LiquidButton from "../ui/liquid-button";

export default function SelectedWorkSection() {
  return (
    <section className="section-viewport" id="work">
      <div className="section-head-bar">
        <div>
          <span className="section-mono-tag">PORTFOLIO</span>
          <h2 className="section-title">SELECTED WORK</h2>
        </div>
        <LiquidButton
          href="#contact"
          size="sm"
          fillColor="#d4ff00"
          textColor="#d4ff00"
          activeTextColor="#0b0c10"
          borderColor="rgba(212, 255, 0, 0.3)"
          style={{ backgroundColor: "transparent", color: "#d4ff00" }}
          className="font-bold text-xs"
        >
          SEE ALL WORK <ArrowRight size={14} />
        </LiquidButton>
      </div>

      <div className="projects-three-grid">
        {selectedProjects.map((project) => (
          <TiltCard key={project.id} className="project-card" maxTilt={6}>
            {/* Visual UI Preview Container */}
            <div className={`card-preview-window preview-${project.type}`}>
              {project.type === "fintech" && (
                <div className="mockup-fintech">
                  <div className="mock-card-header">
                    <span className="mock-pill">Vault Account</span>
                    <TrendingUp size={14} className="text-electric-lime" />
                  </div>
                  <div className="mock-balance">
                    <span className="currency">$</span>
                    <span className="amount">48,290</span>
                    <span className="cents">.40</span>
                  </div>
                  <div className="mock-stat-badge">
                    <span>{project.stats}</span>
                  </div>

                  <svg
                    className="mock-chart-svg"
                    viewBox="0 0 280 80"
                    fill="none"
                  >
                    <defs>
                      <linearGradient
                        id="limeGlowModular"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#d4ff00" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#d4ff00" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 65 Q 40 50, 70 58 T 140 32 T 210 38 T 280 12 L 280 80 L 0 80 Z"
                      fill="url(#limeGlowModular)"
                    />
                    <path
                      d="M0 65 Q 40 50, 70 58 T 140 32 T 210 38 T 280 12"
                      stroke="#d4ff00"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="280" cy="12" r="4" fill="#d4ff00" />
                  </svg>

                  <div className="mock-trans-row">
                    <div className="trans-dot" />
                    <span>Stripe Payout</span>
                    <strong>+$3,450.00</strong>
                  </div>
                </div>
              )}

              {project.type === "wellness" && (
                <div className="mockup-wellness">
                  <div className="wellness-header">
                    <span className="wellness-badge">Mindfulness Loop</span>
                    <Activity size={14} className="text-sage" />
                  </div>
                  <div className="wellness-ring-box">
                    <div className="ring-progress">
                      <span className="ring-score">84%</span>
                      <span className="ring-label">Recovery</span>
                    </div>
                  </div>
                  <div className="wellness-streak-box">
                    <div className="streak-bar-wrap">
                      <span className="streak-bar" style={{ width: "92%" }} />
                    </div>
                    <div className="wellness-metric-row">
                      <span>18-Day Meditation Streak</span>
                      <strong>+42m Today</strong>
                    </div>
                  </div>
                </div>
              )}

              {project.type === "ecommerce" && (
                <div className="mockup-ecommerce">
                  <div className="ecom-top-bar">
                    <span className="ecom-tag">COLLECTION N° 04</span>
                    <ShoppingBag size={14} className="text-electric-lime" />
                  </div>
                  <div className="ecom-product-frame">
                    <div className="ecom-visual-placeholder">
                      <div className="ecom-art-cube" />
                    </div>
                    <div className="ecom-product-info">
                      <span className="ecom-title">Atelier Minimal Lamp</span>
                      <span className="ecom-price">$420</span>
                    </div>
                  </div>
                  <div className="ecom-footer-strip">
                    <span>Limited Run of 50</span>
                    <span className="ecom-cta">Quick View →</span>
                  </div>
                </div>
              )}
            </div>

            {/* Card Meta Content */}
            <div className="card-info">
              <div className="card-cat-wrap">
                <span className="cat-pill">{project.category}</span>
                <a
                  href="#contact"
                  className="card-arrow-btn"
                  aria-label={`Inquire about ${project.title}`}
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <h3 className="card-title">{project.title}</h3>
              <p className="card-desc">{project.description}</p>

              <div className="card-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

