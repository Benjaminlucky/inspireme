"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactHero() {
  const sectionRef = useRef(null);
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
      ref={sectionRef}
      style={{
        background: "#000",
        paddingTop: "calc(var(--spacing-nav) + clamp(60px, 8vw, 100px))",
        paddingBottom: "clamp(60px, 8vw, 100px)",
        paddingLeft: "clamp(24px, 5vw, 80px)",
        paddingRight: "clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Background grid */}
      <div className="grid-overlay" />

      {/* Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "30%",
          left: "20%",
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
        {/* Left — headline */}
        <div>
          {/* Label */}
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
              Get In Touch
            </span>
          </div>

          {/* Headline */}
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
                color: "rgba(255,255,255,0.55)",
                ...anim(0.2),
              }}
            >
              Let&apos;s Build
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
              Something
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
              Extraordinary.
            </span>
          </h1>
        </div>

        {/* Right — descriptor */}
        <div style={{ maxWidth: "360px", ...anim(0.5) }}>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.35)",
              lineHeight: 1.85,
              margin: "0 0 28px",
              letterSpacing: "0.01em",
            }}
          >
            Whether you have a fully formed brief or just a spark of an idea —
            we want to hear from you. The conversation costs nothing. The
            transformation is priceless.
          </p>

          {/* Quick stats */}
          <div style={{ display: "flex", gap: "32px" }}>
            {[
              { val: "24hrs", label: "Response time" },
              { val: "Free", label: "First consultation" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(20px, 2.5vw, 28px)",
                    fontWeight: 800,
                    color: "var(--color-orange)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    marginBottom: "6px",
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
                    color: "rgba(255,255,255,0.25)",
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
