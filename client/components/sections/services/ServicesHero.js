"use client";

import { useEffect, useState } from "react";

export default function ServicesHero() {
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
          top: "20%",
          right: "5%",
          width: "45vw",
          height: "45vw",
          background:
            "radial-gradient(circle, rgba(249,80,6,0.06) 0%, transparent 70%)",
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "36px",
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
            What We Do
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 100px)",
            alignItems: "end",
          }}
          className="services-hero-grid"
        >
          <h1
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
                fontSize: "clamp(44px, 7vw, 100px)",
                fontWeight: 200,
                color: "rgba(255,255,255,0.5)",
                ...anim(0.2),
              }}
            >
              Six Disciplines.
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(44px, 7vw, 100px)",
                fontWeight: 900,
                color: "#fff",
                ...anim(0.32),
              }}
            >
              One Standard
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(44px, 7vw, 100px)",
                fontWeight: 900,
                color: "var(--color-orange)",
                ...anim(0.44),
              }}
            >
              of Excellence.
            </span>
          </h1>

          <div style={{ ...anim(0.5) }}>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(14px, 1.4vw, 18px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.38)",
                lineHeight: 1.85,
                margin: "0 0 36px",
                letterSpacing: "0.01em",
              }}
            >
              From the first logo to the last frame — every service we offer is
              built around a single obsession: making your brand impossible to
              ignore.
            </p>

            <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
              {[
                { num: "6", label: "Core Services" },
                { num: "200+", label: "Brands Served" },
                { num: "8+", label: "Years Active" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "clamp(24px, 3vw, 36px)",
                      fontWeight: 900,
                      color: "var(--color-orange)",
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      marginBottom: "6px",
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.22)",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
