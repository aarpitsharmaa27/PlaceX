import React from "react";

export default function ZorvaLogo({ tagline = true }) {
  return (
    <div className={`zorva-brand-image ${tagline ? "" : "zorva-brand-image-compact"}`}>
      <img
        src="/Zorva-logo.png"
        alt="ZORVA — Smarter Careers, Powered by AI"
      />
    </div>
  );
}
