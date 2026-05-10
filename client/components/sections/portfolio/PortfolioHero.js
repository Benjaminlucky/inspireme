"use client";

import { useEffect, useState } from "react";

export default function PortfolioHero() {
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
        paddingBottom: "clamp(52px, 7vw, 80px)",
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
          right: "8%",
          width: "40vw",
          height: "40vw",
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
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "32px",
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
              Our Work
            </span>
          </div>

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
              Projects That Prove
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
              What Words{" "}
              <span style={{ color: "var(--color-orange)" }}>Can&apos;t.</span>
            </span>
          </h1>
        </div>

        <div style={{ maxWidth: "340px", ...anim(0.45) }}>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(13px, 1.3vw, 16px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.32)",
              lineHeight: 1.85,
              margin: "0 0 28px",
              letterSpacing: "0.01em",
            }}
          >
            Two hundred brands. Eight years. Every project built on the same
            foundation — strategy first, craft always, results guaranteed.
          </p>
          <div style={{ display: "flex", gap: "32px" }}>
            {[
              { val: "200+", label: "Projects" },
              { val: "8+", label: "Years" },
              { val: "6", label: "Disciplines" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(22px, 3vw, 32px)",
                    fontWeight: 900,
                    color: "var(--color-orange)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    marginBottom: "5px",
                  }}
                >
                  {s.val}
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
    </section>
  );
}
