"use client";

import { useEffect, useState } from "react";

const MARQUEE_ITEMS = [
  "Strategy",
  "Creativity",
  "Excellence",
  "Impact",
  "Innovation",
  "Boldness",
  "Precision",
  "Partnership",
  "Growth",
  "Transformation",
  "Vision",
  "Craft",
];

export default function AboutHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section
      style={{
        background: "#000",
        position: "relative",
        overflow: "hidden",
        paddingTop: "calc(var(--spacing-nav) + clamp(60px, 8vw, 110px))",
        paddingBottom: "0",
      }}
    >
      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Orange glow blob */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: "50vw",
          height: "50vw",
          background:
            "radial-gradient(circle, rgba(249,80,6,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          padding: "0 clamp(24px, 5vw, 80px)",
          position: "relative",
          zIndex: 1,
          paddingBottom: "clamp(60px, 8vw, 100px)",
        }}
      >
        {/* Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "40px",
            ...anim(0.1),
          }}
        >
          <div
            style={{
              width: visible ? "32px" : "0px",
              height: "1px",
              background: "var(--color-orange)",
              transition: "width 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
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
            About Us
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-montserrat)",
            margin: "0 0 clamp(40px, 5vw, 64px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "clamp(44px, 7.5vw, 110px)",
              fontWeight: 200,
              color: "rgba(255,255,255,0.5)",
              ...anim(0.2),
            }}
          >
            We Don&apos;t Just
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(44px, 7.5vw, 110px)",
              fontWeight: 900,
              color: "#fff",
              ...anim(0.32),
            }}
          >
            Build Brands.
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(44px, 7.5vw, 110px)",
              fontWeight: 900,
              color: "var(--color-orange)",
              ...anim(0.44),
            }}
          >
            We Build Legends.
          </span>
        </h1>

        {/* Two-col descriptor */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px, 5vw, 80px)",
            ...anim(0.55),
          }}
          className="about-hero-grid"
        >
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(15px, 1.5vw, 19px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.85,
              margin: 0,
              letterSpacing: "0.01em",
            }}
          >
            Founded on the belief that Nigerian businesses deserve world-class
            creative — InspireMe Media Networks is where bold strategy meets
            exceptional craft.
          </p>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.28)",
              lineHeight: 1.85,
              margin: 0,
              letterSpacing: "0.01em",
            }}
          >
            From a small team of passionate creatives to a full-service agency
            serving 200+ brands — we&apos;ve never lost sight of what drives us:
            making every client brand impossible to ignore.
          </p>
        </div>
      </div>

      {/* Scrolling marquee strip */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "var(--color-deep)",
          overflow: "hidden",
          padding: "20px 0",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "0",
            width: "max-content",
            animation: "marquee 30s linear infinite",
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0",
                padding: "0 40px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(13px, 1.2vw, 15px)",
                fontWeight: 500,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color:
                  i % 3 === 0 ? "var(--color-orange)" : "rgba(255,255,255,0.2)",
                whiteSpace: "nowrap",
              }}
            >
              {item}
              <span
                style={{
                  display: "inline-block",
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "var(--color-orange)",
                  marginLeft: "40px",
                  opacity: 0.4,
                }}
              />
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
