import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { heroSlides } from "../../data/portfolioData";
import MorphText from "../ui/morph-text";
import LiquidButton from "../ui/liquid-button";
import StatsCounter from "../ui/stats-counter";
import TypingKeyboard from "../ui/typing-keyboard";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <section className="hero-viewport" id="home">
      <div className="hero-container">
        {/* Left Column */}
        <div className="hero-text-col">
          <div className="eyebrow-pill">
            <span className="pill-indicator" />
            <span>PRODUCT DESIGNER & DIGITAL STUDIO</span>
          </div>

          <h1 className="hero-display-title">
            Designing digital experiences with{" "}
            <MorphText
              words={["clarity", "precision", "impact", "elegance"]}
              className="text-electric-lime"
            />
          </h1>

          <p className="hero-lead">
            {activeSlide.subtitle}
          </p>

          <div className="hero-actions">
            <LiquidButton
              href="#work"
              size="lg"
              fillColor="#0b0c10"
              textColor="#0b0c10"
              activeTextColor="#d4ff00"
              borderColor="#d4ff00"
              style={{ backgroundColor: "#d4ff00", color: "#0b0c10" }}
              className="font-bold shadow-[0_10px_28px_rgba(212,255,0,0.22)]"
            >
              View selected work <ArrowRight size={16} />
            </LiquidButton>

            <LiquidButton
              href="#contact"
              size="lg"
              fillColor="#2754e6"
              textColor="#f4f4ef"
              activeTextColor="#ffffff"
              borderColor="rgba(255, 255, 255, 0.2)"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", color: "#f4f4ef" }}
              className="font-bold"
            >
              Start a project <ArrowUpRight size={16} />
            </LiquidButton>
          </div>

          {/* Bottom Hero Indicators: Carousel & Metric */}
          <div className="hero-footer-bar">
            <div className="carousel-control">
              <span className="carousel-index">
                <strong>{activeSlide.index}</strong> / 03
              </span>
              <div className="carousel-buttons">
                <button
                  onClick={prevSlide}
                  className="carousel-btn"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextSlide}
                  className="carousel-btn"
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="hero-metric-tag">
              <span className="metric-val">
                <StatsCounter
                  key={activeSlide.index}
                  target={activeSlide.metricValue}
                  prefix={activeSlide.metricPrefix || ""}
                  suffix={activeSlide.metricSuffix || ""}
                  decimals={activeSlide.metricValue < 1 ? 2 : 0}
                />
              </span>
              <span className="metric-lbl">{activeSlide.metricLabel}</span>
            </div>
          </div>
        </div>

        {/* Right Hero Visual Column with Vengeance UI TypingKeyboard */}
        <div className="hero-visual-col hero-keyboard-col">
          <div className="vertical-watermark">
            <span>{activeSlide.tagline}</span>
          </div>
          <TypingKeyboard
            autoTypeText="Lunasolnexa Technologies. Designing digital experiences with clarity, precision, and impact.       "
            accentColor="#2754e6"
            secondaryAccent="#d4ff00"
            scale={0.7}
          />
        </div>
      </div>
    </section>
  );
}
