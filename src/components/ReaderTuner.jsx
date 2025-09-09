"use client";

import { useEffect, useMemo, useState } from "react";

export default function ReaderTuner({ children }) {
  const [scale, setScale] = useState(1.0); // 0.9–1.3
  const [contrast, setContrast] = useState(1); // 0=Soft, 1=High, 2=Max

  // Load saved prefs
  useEffect(() => {
    try {
      const s = parseFloat(localStorage.getItem("reader:scale") || "1");
      const c = parseInt(localStorage.getItem("reader:contrast") || "1", 10);
      if (!Number.isNaN(s)) setScale(Math.min(1.3, Math.max(0.9, s)));
      if (!Number.isNaN(c)) setContrast(Math.min(2, Math.max(0, c)));
    } catch {}
  }, []);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem("reader:scale", String(scale));
      localStorage.setItem("reader:contrast", String(contrast));
    } catch {}
  }, [scale, contrast]);

  // Stronger steps for text + bg + clarity
  const { textColor, bgColor, shadow } = useMemo(() => {
    if (contrast === 2) {
      return {
        textColor: "#ffffff", // brightest
        bgColor: "#000000", // darkest bg
        shadow: "0 0 2px rgba(255,255,255,0.25)",
      };
    }
    if (contrast === 1) {
      return {
        textColor: "#F2F4F7", // high-contrast text
        bgColor: "var(--site-bg)", // your default dark gray (#060606)
        shadow: "0 0 1px rgba(255,255,255,0.16)",
      };
    }
    return {
      textColor: "var(--site-soft-white)", // softer
      bgColor: "#1a1a1a", // lighter dark gray
      shadow: "none",
    };
  }, [contrast]);

  const dec = () => setScale((s) => Math.max(0.9, +(s - 0.05).toFixed(2)));
  const inc = () => setScale((s) => Math.min(1.3, +(s + 0.05).toFixed(2)));
  const toggleContrast = () => setContrast((c) => (c + 1) % 3);

  const label = contrast === 0 ? "Soft" : contrast === 1 ? "High" : "Max";

  return (
    <div
      style={{
        "--reader-scale": scale,
        "--reader-text": textColor,
        "--reader-bg": bgColor,
        "--reader-shadow": shadow,
      }}
    >
      {/* Controls */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={dec}
          className="rounded-lg px-3 py-1.5 text-xs font-semibold hover-tint-red"
          style={{
            border: "1px solid var(--site-red)",
            color: "var(--site-red-text)",
          }}
        >
          Font size -
        </button>
        <button
          type="button"
          onClick={inc}
          className="rounded-lg px-3 py-1.5 text-xs font-semibold hover-tint-red"
          style={{
            border: "1px solid var(--site-red)",
            color: "var(--site-red-text)",
          }}
        >
          Font size +
        </button>
        <button
          type="button"
          onClick={toggleContrast}
          className="rounded-lg px-3 py-1.5 text-xs font-semibold hover-tint-red"
          style={{
            border: "1px solid var(--site-red)",
            color: "var(--site-red-text)",
          }}
          aria-label="Toggle contrast"
          title="Toggle contrast"
        >
          Contrast: {label}
        </button>
      </div>

      {/* Content */}
      {children}
    </div>
  );
}
