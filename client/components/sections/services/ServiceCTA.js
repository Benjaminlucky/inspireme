"use client";

import { useState } from "react";
import Link from "next/link";
import { useModal } from "@/lib/ModalContext";

export default function ServiceCTA({ service }) {
  const { openModal } = useModal();

  return (
    <section
      style={{
        background: "var(--color-deep)",
        padding: "clamp(72px, 9vw, 120px) clamp(24px, 5vw, 80px)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "50vw",
          height: "50vw",
          background:
            "radial-gradient(circle, rgba(249,80,6,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "14px",
            marginBottom: "36px",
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
            Ready to Start?
          </span>
          <div
            style={{
              width: "32px",
              height: "1px",
              background: "var(--color-orange)",
            }}
          />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(32px, 5.5vw, 72px)",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
            margin: "0 0 24px",
          }}
        >
          Let&apos;s Build Your{" "}
          <span style={{ color: "var(--color-orange)" }}>{service}</span>
          <br />
          Strategy Today.
        </h2>

        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(13px, 1.3vw, 16px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.32)",
            lineHeight: 1.85,
            margin: "0 auto 48px",
            maxWidth: "480px",
            letterSpacing: "0.01em",
          }}
        >
          No commitment required. We&apos;ll review your brief, ask the right
          questions, and come back with a clear plan and honest pricing.
        </p>

        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "24px",
          }}
        >
          <PrimaryBtn onClick={openModal}>Get a Free Quote</PrimaryBtn>
          <SecondaryBtn href="/portfolio">See Our Work</SecondaryBtn>
        </div>

        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 300,
            color: "rgba(255,255,255,0.18)",
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          Response within 24 hours · Free first consultation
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
        padding: "16px 36px",
        background: hov ? "var(--color-orange-soft)" : "var(--color-orange)",
        color: "#fff",
        border: "none",
        borderRadius: "2px",
        cursor: "none",
        transition: "all 0.3s ease",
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
        padding: "16px 36px",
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
