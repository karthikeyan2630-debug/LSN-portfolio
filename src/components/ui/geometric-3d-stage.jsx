import React, { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

export default function Geometric3DStage({ tagline = "IDEAS / INTERFACES / IMPACT" }) {
  const stageRef = useRef(null);
  const [offsets, setOffsets] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / 18;
    const y = (e.clientY - (rect.top + rect.height / 2)) / 18;
    setOffsets({ x, y });
  };

  const handleMouseLeave = () => {
    setOffsets({ x: 0, y: 0 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-visual-col"
    >
      {/* Vertical Rotated Watermark */}
      <div className="vertical-watermark">
        <span>{tagline}</span>
      </div>

      {/* 3D Composition Stage */}
      <div className="sculpture-stage">
        <div className="stage-glow" />

        {/* Lime 3D Block with Parallax */}
        <div
          className="cube-wrapper"
          style={{
            transform: `perspective(700px) rotateX(${16 - offsets.y * 0.8}deg) rotateY(${-24 + offsets.x * 0.8}deg) translateZ(${offsets.x * 2}px)`,
            transition: "transform 0.15s ease-out"
          }}
        >
          <div className="lime-3d-block">
            <div className="face-front">
              <span className="face-code">LSN.01</span>
            </div>
          </div>
        </div>

        {/* Translucent Cobalt-Blue Sphere with Parallax */}
        <div
          className="cobalt-sphere"
          style={{
            transform: `translate3d(${-offsets.x * 1.4}px, ${-offsets.y * 1.4}px, 0)`,
            transition: "transform 0.15s ease-out"
          }}
        >
          <div className="sphere-specular" />
          <div className="sphere-caustic" />
        </div>

        {/* Textured Warm Porcelain Sphere with Parallax */}
        <div
          className="porcelain-sphere"
          style={{
            transform: `translate3d(${offsets.x * 1.1}px, ${offsets.y * 1.1}px, 0)`,
            transition: "transform 0.15s ease-out"
          }}
        >
          <div className="porcelain-texture" />
          <div className="porcelain-shadow" />
        </div>

        {/* Floating micro-badges */}
        <div
          className="floating-ui-pill float-top"
          style={{
            transform: `translate3d(${offsets.x * 0.6}px, ${offsets.y * 0.6}px, 0)`,
            transition: "transform 0.2s ease-out"
          }}
        >
          <Sparkles size={14} className="text-electric-lime" />
          <span>Interface Systems</span>
        </div>

        <div
          className="floating-ui-pill float-bottom"
          style={{
            transform: `translate3d(${-offsets.x * 0.6}px, ${-offsets.y * 0.6}px, 0)`,
            transition: "transform 0.2s ease-out"
          }}
        >
          <div className="mini-live-chart" />
          <span>High-Fidelity Code</span>
        </div>
      </div>
    </div>
  );
}

