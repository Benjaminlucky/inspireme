"use client";

import { useState } from "react";
import Link from "next/link";
import { useModal } from "@/lib/ModalContext";

export default function AboutCTA() {
  const { openModal } = useModal();

  return (
    <section
      style={{
        background: "#000",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60vw",
          height: "60vw",
          background:
            "radial-gradient(circle, rgba(249,80,6,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "14px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "1px",
              background: "var(--color-orange)",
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
            Work With Us
          </span>
          <div
            style={{
              width: "32px",
              height: "1px",
              background: "var(--color-orange)",
            }}
          />
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "var(--font-montserrat)",
            margin: "0 0 clamp(20px, 3vw, 32px)",
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "clamp(36px, 6vw, 86px)",
              fontWeight: 200,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            Great Brands
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(36px, 6vw, 86px)",
              fontWeight: 900,
              color: "#fff",
            }}
          >
            Don&apos;t Happen
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(36px, 6vw, 86px)",
              fontWeight: 900,
              color: "var(--color-orange)",
            }}
          >
            By Accident.
          </span>
        </h2>

        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(14px, 1.4vw, 17px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.32)",
            lineHeight: 1.85,
            margin: "0 auto clamp(40px, 5vw, 60px)",
            maxWidth: "480px",
            letterSpacing: "0.01em",
          }}
        >
          They&apos;re built with intention, strategy, and craft. Let&apos;s
          build yours together.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <PrimaryBtn onClick={openModal}>Start a Project</PrimaryBtn>
          <SecondaryBtn href="/portfolio">See Our Work</SecondaryBtn>
        </div>

        {/* Bottom micro-copy */}
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 300,
            color: "rgba(255,255,255,0.18)",
            margin: "clamp(24px, 3vw, 36px) 0 0",
            letterSpacing: "0.05em",
          }}
        >
          No commitment required · Free first consultation · Response within 24
          hours
        </p>
      </div>
    </section>
  );
}

function PrimaryBtn({ onClick, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "var(--font-montserrat)",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        padding: "18px 40px",
        background: hov ? "var(--color-orange-soft)" : "var(--color-orange)",
        color: "#fff",
        border: "none",
        borderRadius: "2px",
        cursor: "none",
        transition:
          "background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        boxShadow: hov ? "0 16px 48px rgba(249,80,6,0.4)" : "none",
      }}
    >
      {children}
      <svg
        width="13"
        height="13"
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
    </button>
  );
}

function SecondaryBtn({ href, children }) {
  const [hov, setHov] = useState(false);
  return (
    <Link
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "var(--font-montserrat)",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        textDecoration: "none",
        padding: "18px 40px",
        background: "transparent",
        color: hov ? "#fff" : "rgba(255,255,255,0.35)",
        border: `1px solid ${hov ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
        borderRadius: "2px",
        cursor: "none",
        transition: "all 0.3s ease",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
      }}
    >
      {children}
    </Link>
  );
}
