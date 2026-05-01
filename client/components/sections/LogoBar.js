"use client";

import { useRef, useEffect, useState } from "react";

const ROW_1 = [
  "Horizon Real Estate",
  "Gabvic Homes",
  "GrayGold Realty",
  "Estate Syndicates",
  "Kemchuta Homes",
  "Phran6 Properties",
  "Alaafin Imperial Court",
  "Swiftly Logistics",
];

const ROW_2 = [
  "Mark V Technologies",
  "Platinum Cape Realtors",
  "Gray Gold Investment",
  "Obi & Partners",
  "Adaeze Beauty Studio",
  "Horizon Group",
  "InspireMe Studios",
  "Lagos Prime Properties",
];

export default function LogoBar() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  // Pause on hover
  const pause = (ref) => {
    if (ref.current) ref.current.style.animationPlayState = "paused";
  };
  const resume = (ref) => {
    if (ref.current) ref.current.style.animationPlayState = "running";
  };

  return (
    <div
      style={{
        background: "var(--color-deep)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Label */}
      <div
        style={{
          textAlign: "center",
          padding: "32px 0 24px",
          fontFamily: "var(--font-montserrat)",
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.18)",
        }}
      >
        Trusted by ambitious brands
      </div>

      {/* ── ROW 1 — moves left ── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          marginBottom: "0",
          // Fade edges
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
        onMouseEnter={() => pause(row1Ref)}
        onMouseLeave={() => resume(row1Ref)}
      >
        <div
          ref={row1Ref}
          style={{
            display: "flex",
            gap: "0",
            width: "max-content",
            animation: "marquee 32s linear infinite",
            paddingBottom: "20px",
          }}
        >
          {/* Duplicate for seamless loop */}
          {[...ROW_1, ...ROW_1].map((name, i) => (
            <MarqueeItem key={`r1-${i}`} name={name} index={i} />
          ))}
        </div>
      </div>

      {/* ── ROW 2 — moves right ── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
        onMouseEnter={() => pause(row2Ref)}
        onMouseLeave={() => resume(row2Ref)}
      >
        <div
          ref={row2Ref}
          style={{
            display: "flex",
            gap: "0",
            width: "max-content",
            animation: "marquee 38s linear infinite reverse",
            paddingBottom: "28px",
          }}
        >
          {[...ROW_2, ...ROW_2].map((name, i) => (
            <MarqueeItem key={`r2-${i}`} name={name} index={i} dim />
          ))}
        </div>
      </div>

      {/* Bottom orange accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(249,80,6,0.2) 30%, rgba(249,80,6,0.2) 70%, transparent 100%)",
        }}
      />
    </div>
  );
}

function MarqueeItem({ name, index, dim }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0",
        padding: "0 48px",
        cursor: "default",
        flexShrink: 0,
      }}
    >
      {/* Separator dot */}
      <span
        style={{
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: hov ? "var(--color-orange)" : "rgba(249,80,6,0.3)",
          display: "inline-block",
          marginRight: "48px",
          flexShrink: 0,
          transition: "background 0.3s ease",
        }}
      />
      <span
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(11px, 1.1vw, 13px)",
          fontWeight: hov ? 600 : 400,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: hov
            ? "#fff"
            : dim
              ? "rgba(255,255,255,0.12)"
              : "rgba(255,255,255,0.18)",
          transition: "color 0.3s ease, font-weight 0.2s ease",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>
    </div>
  );
}
