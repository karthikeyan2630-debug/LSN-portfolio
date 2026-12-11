import React, { useState, useEffect } from "react";

export default function MorphText({
  words = ["clarity", "precision", "impact", "elegance"],
  interval = 3200,
  className = ""
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setAnimating(false);
      }, 350);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={`vengeance-morph-wrapper ${className}`}>
      <span
        className={`vengeance-morph-word ${animating ? "morph-out" : "morph-in"}`}
      >
        {words[currentIndex]}
      </span>
    </span>
  );
}

