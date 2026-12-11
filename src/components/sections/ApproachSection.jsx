import React from "react";
import { CheckCircle2 } from "lucide-react";
import { steps } from "../../data/portfolioData";

export default function ApproachSection() {
  return (
    <section className="section-viewport" id="approach">
      <div className="section-head-bar">
        <div>
          <span className="section-mono-tag">METHODOLOGY</span>
          <h2 className="section-title">HOW WE WORK</h2>
        </div>
        <p className="section-subtext">
          A structured, transparent pipeline engineered for speed and surgical precision.
        </p>
      </div>

      <div className="steps-flow-container">
        {steps.map((st, i) => (
          <div key={st.number} className="step-flow-row">
            <div className="step-counter-pod">
              <span className="step-num">{st.number}</span>
              {i < steps.length - 1 && <div className="step-connector-line" />}
            </div>

            <div className="step-body-content">
              <div className="step-meta-header">
                <span className="step-badge">{st.badge}</span>
                <h3 className="step-title">{st.title}</h3>
              </div>
              <p className="step-desc">{st.description}</p>
            </div>

            <div className="step-status-icon">
              <CheckCircle2 size={20} className="text-electric-lime" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

