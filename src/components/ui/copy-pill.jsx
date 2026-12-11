import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyPill({
  text = "contact@lunasolnexa.in",
  label = "Copy",
  copiedLabel = "Copied!",
  className = ""
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className={`vengeance-copy-pill ${copied ? "copied" : ""} ${className}`}
      title="Click to copy"
    >
      <span className="copy-icon-wrap">
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </span>
      <span className="copy-label-text">{copied ? copiedLabel : label}</span>
    </button>
  );
}

