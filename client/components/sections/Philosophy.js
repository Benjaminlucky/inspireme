"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const PhilosophyScene = dynamic(
  () => import("@/components/three/PhilosophyScene"),
  {
    ssr: false,
    loading: () => null,
  },
);

const PILLARS = [
  {
    num: "01",
    title: "Strategy First",
    body: "We don't pick up a brush until we understand your market, your audience, and your competitive edge.",
  },
  {
    num: "02",
    title: "End-to-End",
    body: "One agency. Six capabilities. Zero handoffs. Quality never gets lost in translation.",
  },
  {
    num: "03",
    title: "Results Over Aesthetics",
    body: "Beautiful work that doesn't convert is decoration. We obsess over craft and performance in equal measure.",
  },
];

// ── Glowing hover-reactive "Creativity" word ──
function GlowWord({ visible, delay }) {
  const [hov, setHov] = useState(false);

  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "block",
        fontSize: "clamp(72px, 14vw, 200px)",
        fontWeight: 900,
        letterSpacing: "-0.05em",
        lineHeight: 0.88,
        cursor: "default",
        userSelect: "none",
        // Base state — dim white
        color: hov ? "#ffffff" : "rgba(255,255,255,0.15)",
        // The glow — text-shadow layers build depth
        textShadow: hov
          ? `
            0 0 40px rgba(249,80,6,0.9),
            0 0 80px rgba(249,80,6,0.6),
            0 0 120px rgba(249,80,6,0.35),
            0 0 200px rgba(249,80,6,0.15)
          `
          : `
            0 0 60px rgba(255,255,255,0.04),
            0 0 120px rgba(255,255,255,0.02)
          `,
        transition: hov
          ? "color 0.4s ease, text-shadow 0.4s ease"
          : "color 0.8s ease, text-shadow 0.8s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(48px)",
        transitionProperty: "opacity, transform, color, text-shadow",
        transitionDuration: `1.1s, 1.1s, ${hov ? "0.4s" : "0.8s"}, ${hov ? "0.4s" : "0.8s"}`,
        transitionTimingFunction: `cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease, ease`,
        transitionDelay: `${delay}s, ${delay}s, 0s, 0s`,
      }}
    >
      Creativity
    </span>
  );
}

export default function Philosophy() {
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

  const anim = (delay = 0, axis = "Y") => ({
    opacity: visible ? 1 : 0,
    transform: visible
      ? "translate(0,0)"
      : axis === "Y"
        ? "translateY(48px)"
        : "translateX(-32px)",
    transition: `opacity 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ══ PART 1 — Full bleed scene with overlaid headline ══ */}
      <div
        style={{
          position: "relative",
          height: "clamp(500px, 80vh, 820px)",
          overflow: "hidden",
        }}
      >
        {/* 3D Canvas — fills the whole block */}
        <div style={{ position: "absolute", inset: 0 }}>
          <PhilosophyScene />
        </div>

        {/* Bottom fade into black */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "55%",
            background: "linear-gradient(to top, #000 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Top fade */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "25%",
            background: "linear-gradient(to bottom, #000 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Section label — top left */}
        <div
          style={{
            position: "absolute",
            top: "clamp(32px, 5vw, 52px)",
            left: "clamp(24px, 5vw, 80px)",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            gap: "14px",
            ...anim(0.1),
          }}
        >
          <div
            style={{
              width: visible ? "36px" : "0px",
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
            Our Philosophy
          </span>
        </div>

        {/* MASSIVE headline — centered over scene */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 clamp(24px, 5vw, 80px)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              margin: 0,
              lineHeight: 0.88,
              letterSpacing: "-0.05em",
            }}
          >
            {/* "Creativity" — glowing solid text, hover reactive */}
            <GlowWord visible={visible} delay={0.2} />

            {/* "without strategy" — thin italic */}
            <span
              style={{
                display: "block",
                fontSize: "clamp(28px, 5vw, 72px)",
                fontWeight: 100,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.5)",
                letterSpacing: "-0.02em",
                marginTop: "-4px",
                pointerEvents: "none",
                ...anim(0.32),
              }}
            >
              without strategy
            </span>

            {/* "is just art." */}
            <span
              style={{
                display: "block",
                fontSize: "clamp(48px, 9vw, 130px)",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.05em",
                marginTop: "4px",
                pointerEvents: "none",
                ...anim(0.44),
              }}
            >
              is just <span style={{ color: "var(--color-orange)" }}>art.</span>
            </span>
          </h2>
        </div>
      </div>

      {/* ══ PART 2 — Body copy + pull quote ══ */}
      <div
        style={{
          padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px, 6vw, 120px)",
          alignItems: "start",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Left — body */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(15px, 1.6vw, 20px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.85,
              margin: "0 0 40px",
              letterSpacing: "0.01em",
              ...anim(0.15),
            }}
          >
            We believe every brand has an untold story powerful enough to
            reshape its market. At InspireMe, we don&apos;t deliver services —
            we deliver{" "}
            <span style={{ color: "#fff", fontWeight: 500 }}>
              transformation.
            </span>
          </p>

          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.4vw, 17px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.3)",
              lineHeight: 1.85,
              margin: "0 0 48px",
              letterSpacing: "0.01em",
              ...anim(0.25),
            }}
          >
            Our multidisciplinary team of strategists, designers, developers,
            marketers, and filmmakers work as one — ensuring every touchpoint of
            your brand speaks the same language:{" "}
            <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
              excellence.
            </span>
          </p>

          <div style={{ ...anim(0.35) }}>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "14px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
                textDecoration: "none",
                transition: "color 0.3s ease",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.borderBottomColor = "var(--color-orange)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.35)";
                e.currentTarget.style.borderBottomColor =
                  "rgba(255,255,255,0.08)";
              }}
            >
              Who we are
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right — pull quote */}
        <div
          style={{
            ...anim(0.3),
            paddingLeft: "clamp(24px, 3vw, 48px)",
            borderLeft: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Big quote mark */}
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(80px, 10vw, 140px)",
              fontWeight: 900,
              color: "var(--color-orange)",
              lineHeight: 0.7,
              marginBottom: "16px",
              opacity: 0.25,
              letterSpacing: "-0.05em",
              userSelect: "none",
            }}
          >
            &ldquo;
          </div>

          <blockquote
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(22px, 3vw, 38px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.4,
              letterSpacing: "-0.02em",
              margin: "0 0 28px",
            }}
          >
            Your brand is not what you say it is. It&apos;s what they{" "}
            <em
              style={{
                fontStyle: "normal",
                fontWeight: 800,
                color: "#fff",
              }}
            >
              feel
            </em>{" "}
            when they see it.
          </blockquote>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "1px",
                background: "var(--color-orange)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              InspireMe Media Networks
            </span>
          </div>
        </div>
      </div>

      {/* ══ PART 3 — Three pillars ══ */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {PILLARS.map((p, i) => (
          <PillarCard
            key={p.num}
            pillar={p}
            delay={0.1 + i * 0.12}
            visible={visible}
            last={i === PILLARS.length - 1}
          />
        ))}
      </div>

      {/* Mobile */}
      <style>{`
        @media (max-width: 768px) {
          .philosophy-body-grid   { grid-template-columns: 1fr !important; }
          .philosophy-pillar-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function PillarCard({ pillar, delay, visible, last }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(40px, 5vw, 72px) clamp(28px, 3.5vw, 52px)",
        borderRight: last ? "none" : "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
        background: hov ? "rgba(249,80,6,0.035)" : "transparent",
        transition: "background 0.5s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition2: `opacity 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {/* Hover — top orange bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "var(--color-orange)",
          transform: hov ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Large background number */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(80px, 8vw, 120px)",
          fontWeight: 900,
          color: hov ? "rgba(249,80,6,0.06)" : "rgba(255,255,255,0.03)",
          lineHeight: 1,
          position: "absolute",
          top: "16px",
          right: "24px",
          letterSpacing: "-0.05em",
          userSelect: "none",
          transition: "color 0.4s ease",
          pointerEvents: "none",
        }}
      >
        {pillar.num}
      </div>

      {/* Small number label */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: "var(--color-orange)",
          marginBottom: "28px",
          opacity: 0.65,
        }}
      >
        {pillar.num}
      </div>

      {/* Title — big */}
      <h3
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(22px, 2.5vw, 32px)",
          fontWeight: 800,
          color: hov ? "#fff" : "rgba(255,255,255,0.85)",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          margin: "0 0 20px",
          transition: "color 0.3s ease",
        }}
      >
        {pillar.title}
      </h3>

      {/* Body */}
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(13px, 1.1vw, 15px)",
          fontWeight: 300,
          color: "rgba(255,255,255,0.28)",
          lineHeight: 1.85,
          margin: 0,
          letterSpacing: "0.01em",
          maxWidth: "280px",
        }}
      >
        {pillar.body}
      </p>
    </div>
  );
}
