"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ServicePageHero({
  number,
  label,
  headline,
  sub,
  tagline,
  color = "var(--color-orange)",
}) {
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
        paddingTop: "calc(var(--spacing-nav) + clamp(60px, 8vw, 110px))",
        paddingBottom: "clamp(60px, 8vw, 100px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="grid-overlay" />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "50vw",
          height: "50vw",
          background: `radial-gradient(circle, rgba(249,80,6,0.07) 0%, transparent 70%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Breadcrumb */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "40px",
            ...anim(0.1),
          }}
        >
          <Link
            href="/services"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.25)",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--color-orange)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.25)";
            }}
          >
            Services
          </Link>
          <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "12px" }}>
            ›
          </span>
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-orange)",
            }}
          >
            {label}
          </span>
        </div>

        {/* Service number */}
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(249,80,6,0.5)",
            marginBottom: "24px",
            ...anim(0.15),
          }}
        >
          {number}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 100px)",
            alignItems: "end",
          }}
          className="service-page-hero-grid"
        >
          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-montserrat)",
              margin: 0,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
            }}
          >
            {headline.map((line, i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  fontSize: "clamp(40px, 6.5vw, 92px)",
                  fontWeight: i === 0 ? 200 : 900,
                  color:
                    i === headline.length - 1
                      ? "var(--color-orange)"
                      : i === 0
                        ? "rgba(255,255,255,0.5)"
                        : "#fff",
                  ...anim(0.2 + i * 0.12),
                }}
              >
                {line}
              </span>
            ))}
          </h1>

          {/* Right — tagline + sub */}
          <div style={{ ...anim(0.5) }}>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(18px, 2.2vw, 26px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.5,
                letterSpacing: "-0.01em",
                margin: "0 0 24px",
                borderLeft: "2px solid var(--color-orange)",
                paddingLeft: "20px",
              }}
            >
              &ldquo;{tagline}&rdquo;
            </p>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(13px, 1.2vw, 16px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.32)",
                lineHeight: 1.85,
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {sub}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .service-page-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
