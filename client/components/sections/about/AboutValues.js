"use client";

import { useEffect, useRef, useState } from "react";

const VALUES = [
  {
    num: "01",
    title: "Boldness",
    body: "We don't play it safe. We push past the expected to find the extraordinary — in every brief, every design, every campaign.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Precision",
    body: "Every detail matters. From kerning to code to camera angles — we obsess over getting it right the first time.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="2" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Partnership",
    body: "We don't work for clients — we work with them. Your success is our success. Your growth is our growth.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Impact",
    body: "We measure our worth in the results we produce — not just the work we deliver. Beautiful and effective. Always both.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
];

export default function AboutValues() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--color-deep)",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "32px",
            marginBottom: "clamp(52px, 7vw, 80px)",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "28px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition:
                  "opacity 1s ease 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              <div
                style={{
                  width: visible ? "32px" : "0px",
                  height: "1px",
                  background: "var(--color-orange)",
                  transition: "width 0.9s ease 0.3s",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                }}
              >
                Our Values
              </span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-montserrat)",
                margin: 0,
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 200,
                  color: "rgba(255,255,255,0.45)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(32px)",
                  transition:
                    "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
                }}
              >
                The Principles That
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 900,
                  color: "#fff",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(32px)",
                  transition:
                    "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s",
                }}
              >
                Drive Everything{" "}
                <span style={{ color: "var(--color-orange)" }}>We Do.</span>
              </span>
            </h2>
          </div>

          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(13px, 1.2vw, 15px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.28)",
              lineHeight: 1.85,
              maxWidth: "280px",
              margin: 0,
              letterSpacing: "0.01em",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition:
                "opacity 1s ease 0.4s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.4s",
            }}
          >
            Four words. Forty-eight months of proof. The values that have
            defined us since day one.
          </p>
        </div>

        {/* 2x2 Values grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2px",
            background: "rgba(255,255,255,0.04)",
          }}
          className="values-grid"
        >
          {VALUES.map((v, i) => (
            <ValueCard
              key={v.num}
              value={v}
              delay={0.1 + i * 0.1}
              visible={visible}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ValueCard({ value, delay, visible }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(40px, 5vw, 64px) clamp(32px, 4vw, 52px)",
        background: hov ? "rgba(249,80,6,0.04)" : "var(--color-surface)",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `1s, 1s, 0.4s`,
        transitionTimingFunction: `cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease`,
        transitionDelay: `${delay}s, ${delay}s, 0s`,
      }}
    >
      {/* Orange top line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "var(--color-orange)",
          transform: hov ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Ghost background number */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-8px",
          right: "16px",
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(80px, 10vw, 140px)",
          fontWeight: 900,
          color: hov ? "rgba(249,80,6,0.06)" : "rgba(255,255,255,0.025)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
          userSelect: "none",
          pointerEvents: "none",
          transition: "color 0.4s ease",
        }}
      >
        {value.num}
      </div>

      {/* Icon */}
      <div
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "10px",
          background: hov ? "rgba(249,80,6,0.1)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${hov ? "rgba(249,80,6,0.25)" : "rgba(255,255,255,0.06)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)",
          marginBottom: "28px",
          transition: "all 0.35s ease",
        }}
      >
        {value.icon}
      </div>

      {/* Small number label */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: "var(--color-orange)",
          marginBottom: "16px",
          opacity: 0.65,
        }}
      >
        {value.num}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 800,
          color: hov ? "#fff" : "rgba(255,255,255,0.85)",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          margin: "0 0 16px",
          transition: "color 0.3s ease",
        }}
      >
        {value.title}
      </h3>

      {/* Body */}
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(13px, 1.2vw, 15px)",
          fontWeight: 300,
          color: "rgba(255,255,255,0.32)",
          lineHeight: 1.85,
          margin: 0,
          letterSpacing: "0.01em",
          maxWidth: "360px",
        }}
      >
        {value.body}
      </p>
    </div>
  );
}
