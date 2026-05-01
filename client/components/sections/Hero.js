"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useModal } from "../../lib/ModalContext";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const STATS = [
  { value: "200+", label: "Brands Built" },
  { value: "8+", label: "Years Active" },
  { value: "98%", label: "Client Retention" },
  { value: "6", label: "Disciplines" },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(t);
  }, []);

  const anim = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100svh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        overflow: "hidden",
        background: "#000",
        paddingTop: "var(--spacing-nav)",
      }}
    >
      {/* ══ LEFT — Editorial text ══ */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "clamp(60px, 8vw, 110px) clamp(28px, 5vw, 80px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: "100svh",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            ...anim(0.3),
            marginBottom: "52px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: visible ? "40px" : "0px",
              height: "1px",
              background: "var(--color-orange)",
              transition: "width 1s cubic-bezier(0.16,1,0.3,1) 0.6s",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            Creative Agency · Lagos, Nigeria
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-montserrat)",
            margin: "0 0 44px",
            padding: 0,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "clamp(38px, 5.5vw, 78px)",
              fontWeight: 200,
              color: "rgba(255,255,255,0.72)",
              marginBottom: "2px",
              ...anim(0.4),
            }}
          >
            We Build Brands
          </span>

          <span
            style={{
              display: "block",
              fontSize: "clamp(46px, 7.5vw, 108px)",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 0.88,
              ...anim(0.52),
            }}
          >
            That Can&apos;t Be
          </span>

          <span
            style={{
              display: "block",
              fontSize: "clamp(46px, 7.5vw, 108px)",
              fontWeight: 900,
              color: "var(--color-orange)",
              lineHeight: 0.92,
              ...anim(0.64),
            }}
          >
            Ignored.
          </span>
        </h1>

        {/* Body copy */}
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(13px, 1.2vw, 15px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.35)",
            lineHeight: 1.85,
            margin: "0 0 52px",
            maxWidth: "380px",
            letterSpacing: "0.015em",
            ...anim(0.76),
          }}
        >
          From first impression to lasting legacy — InspireMe Media Networks
          crafts identities, experiences, and campaigns that move people and
          drive measurable growth.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            alignItems: "center",
            ...anim(0.88),
          }}
        >
          <HeroButton onClick={openModal} primary>
            Get in Touch
          </HeroButton>
          <HeroButton href="/portfolio">View Work</HeroButton>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "0",
            marginTop: "64px",
            paddingTop: "32px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            ...anim(1.05),
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                paddingRight: i < STATS.length - 1 ? "20px" : 0,
                paddingLeft: i > 0 ? "20px" : 0,
                borderRight:
                  i < STATS.length - 1
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(18px, 2vw, 24px)",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  marginBottom: "6px",
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "9px",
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

      {/* ══ RIGHT — 3D Scene ══ */}
      <div
        style={{
          position: "relative",
          height: "100%",
          minHeight: "100svh",
        }}
      >
        <HeroScene />

        {/* Left blend into text */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "50%",
            height: "100%",
            background: "linear-gradient(to right, #000 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        {/* Bottom blend */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "20%",
            background: "linear-gradient(to top, #000 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Est. badge */}
        <div
          style={{
            position: "absolute",
            top: "52px",
            right: "40px",
            zIndex: 2,
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 1.4s",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(249,80,6,0.5)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "var(--color-orange)",
                display: "inline-block",
                animation: "var(--animate-pulse-dot)",
                flexShrink: 0,
              }}
            />
            Est. 2017
          </span>
        </div>

        {/* Scroll indicator */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "52px",
            right: "40px",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 1.7s",
          }}
        >
          <div
            style={{
              width: "1px",
              height: "56px",
              background:
                "linear-gradient(to bottom, rgba(249,80,6,0.8), transparent)",
              animation: "var(--animate-scroll-line)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "9px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.18)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            Scroll
          </span>
        </div>
      </div>

      {/* Bottom rule */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(249,80,6,0.3) 25%, rgba(249,80,6,0.3) 75%, transparent 100%)",
          zIndex: 3,
        }}
      />

      {/* Mobile */}
      <style>{`
        @media (max-width: 900px) {
          section { grid-template-columns: 1fr !important; }
          section > div:last-of-type { display: none !important; }
        }
      `}</style>
    </section>
  );
}

function HeroButton({ href, onClick, primary, children }) {
  const [hov, setHov] = useState(false);

  const sharedStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    fontFamily: "var(--font-montserrat)",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    textDecoration: "none",
    padding: "16px 34px",
    borderRadius: "2px",
    border: primary
      ? "none"
      : `1px solid rgba(255,255,255,${hov ? "0.2" : "0.08"})`,
    background: primary
      ? hov
        ? "#ff7340"
        : "#f95006"
      : hov
        ? "rgba(255,255,255,0.04)"
        : "transparent",
    color: primary
      ? "#fff"
      : hov
        ? "rgba(255,255,255,0.75)"
        : "rgba(255,255,255,0.32)",
    transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
    transform: hov ? "translateY(-2px)" : "translateY(0)",
    boxShadow: primary && hov ? "0 16px 48px rgba(249,80,6,0.4)" : "none",
    cursor: "none",
  };

  const inner = (
    <>
      {children}
      {primary && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          style={{
            transform: hov ? "translateX(3px)" : "translateX(0)",
            transition: "transform 0.3s ease",
          }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          ...sharedStyle,
          border: primary ? "none" : sharedStyle.border,
        }}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={sharedStyle}
    >
      {inner}
    </Link>
  );
}
