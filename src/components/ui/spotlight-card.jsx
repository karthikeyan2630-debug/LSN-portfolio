import React, { useRef, useState } from "react";

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(212, 255, 0, 0.22)"
}) {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setPosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`vengeance-spotlight-card ${className}`}
    >
      <div
        className="spotlight-radial-glow"
        style={{
          background: `radial-gradient(circle 280px at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 80%)`,
          opacity: position.opacity
        }}
      />
      <div className="spotlight-card-inner">
        {children}
      </div>
    </div>
  );
}

