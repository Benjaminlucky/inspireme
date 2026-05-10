"use client";

import { useEffect, useRef, useState } from "react";

export default function ServiceFeatures({
  title = "What's Included",
  features,
  note,
}) {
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
        background: "#000",
        padding: "clamp(72px, 9vw, 120px) clamp(24px, 5vw, 80px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "clamp(32px, 5vw, 80px)",
            marginBottom: "clamp(48px, 6vw, 72px)",
            alignItems: "start",
          }}
          className="features-header-grid"
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition:
                  "opacity 1s ease 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              <div
                style={{
                  width: visible ? "28px" : "0px",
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
                Deliverables
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                margin: 0,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(28px)",
                transition:
                  "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
              }}
            >
              {title}
            </h2>
          </div>
          {note && (
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(13px, 1.2vw, 16px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.32)",
                lineHeight: 1.85,
                margin: 0,
                letterSpacing: "0.01em",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition:
                  "opacity 1s ease 0.3s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.3s",
                paddingTop: "clamp(20px, 3vw, 44px)",
              }}
            >
              {note}
            </p>
          )}
        </div>

        {/* Features grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2px",
            background: "rgba(255,255,255,0.04)",
          }}
          className="features-grid"
        >
          {features.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              delay={0.05 + i * 0.07}
              visible={visible}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .features-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 540px) { .features-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 640px) { .features-header-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function FeatureCard({ feature, delay, visible }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(28px, 3.5vw, 44px) clamp(24px, 3vw, 36px)",
        background: hov ? "rgba(249,80,6,0.04)" : "var(--color-surface)",
        position: "relative",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `0.9s, 0.9s, 0.4s`,
        transitionTimingFunction:
          "cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease",
        transitionDelay: `${delay}s, ${delay}s, 0s`,
      }}
    >
      {/* Top line */}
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
          transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Check icon */}
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: hov ? "rgba(249,80,6,0.12)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${hov ? "rgba(249,80,6,0.3)" : "rgba(255,255,255,0.08)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "16px",
          transition: "all 0.3s ease",
          flexShrink: 0,
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)"}
          strokeWidth="2.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h3
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(14px, 1.4vw, 17px)",
          fontWeight: 700,
          color: hov ? "#fff" : "rgba(255,255,255,0.8)",
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
          margin: "0 0 10px",
          transition: "color 0.3s ease",
        }}
      >
        {feature.title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(12px, 1vw, 13px)",
          fontWeight: 300,
          color: "rgba(255,255,255,0.28)",
          lineHeight: 1.8,
          margin: 0,
          letterSpacing: "0.01em",
        }}
      >
        {feature.body}
      </p>
    </div>
  );
}
