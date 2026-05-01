"use client";

import { useState } from "react";
import { useModal } from "@/lib/ModalContext";

const TYPES = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Start a Project",
    body: "You have a clear vision — let's bring it to life. Share your brief and we'll get to work.",
    cta: "Get Started",
    primary: true,
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    title: "Request a Quote",
    body: "Need pricing details? Tell us your requirements and we'll send a tailored proposal.",
    cta: "Get a Quote",
    primary: false,
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    title: "General Enquiry",
    body: "Just exploring? Have questions? We love conversations. Reach out anytime.",
    cta: "Say Hello",
    primary: false,
  },
];

export default function ContactEngagement() {
  const { openModal } = useModal();

  return (
    <section
      style={{
        background: "var(--color-deep)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
        }}
      >
        {/* Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "clamp(40px, 5vw, 64px)",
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
            How Can We Help?
          </span>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2px",
            background: "rgba(255,255,255,0.04)",
          }}
          className="engagement-grid"
        >
          {TYPES.map((type, i) => (
            <EngagementCard
              key={type.title}
              type={type}
              onClick={openModal}
              index={i}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .engagement-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function EngagementCard({ type, onClick, index }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(36px, 4vw, 56px) clamp(28px, 3.5vw, 48px)",
        background: hov ? "rgba(249,80,6,0.04)" : "var(--color-surface)",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.4s ease",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {/* Orange top line */}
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

      {/* Ghost index number */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "16px",
          right: "20px",
          fontFamily: "var(--font-montserrat)",
          fontSize: "80px",
          fontWeight: 900,
          color: hov ? "rgba(249,80,6,0.05)" : "rgba(255,255,255,0.02)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
          userSelect: "none",
          transition: "color 0.4s ease",
          pointerEvents: "none",
        }}
      >
        0{index + 1}
      </div>

      {/* Icon */}
      <div
        style={{
          color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)",
          transition: "color 0.3s ease",
          width: "52px",
          height: "52px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: hov ? "rgba(249,80,6,0.08)" : "rgba(255,255,255,0.04)",
          borderRadius: "8px",
          transition: "color 0.3s ease, background 0.3s ease",
        }}
      >
        {type.icon}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(18px, 2vw, 24px)",
          fontWeight: 800,
          color: hov ? "#fff" : "rgba(255,255,255,0.8)",
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          margin: 0,
          transition: "color 0.3s ease",
        }}
      >
        {type.title}
      </h3>

      {/* Body */}
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(13px, 1.1vw, 15px)",
          fontWeight: 300,
          color: "rgba(255,255,255,0.3)",
          lineHeight: 1.8,
          margin: 0,
          letterSpacing: "0.01em",
          flex: 1,
        }}
      >
        {type.body}
      </p>

      {/* CTA */}
      <button
        onClick={onClick}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          fontFamily: "var(--font-montserrat)",
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.25)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          transition: "color 0.3s ease",
          alignSelf: "flex-start",
        }}
      >
        {type.cta}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          style={{
            transform: hov ? "translateX(4px)" : "translateX(0)",
            transition: "transform 0.3s ease",
          }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
