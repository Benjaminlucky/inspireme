"use client";

import { useState, useEffect } from "react";

const PHONE = "2349021359415"; // International format, no +
const MESSAGE = encodeURIComponent(
  "Hi InspireMe! 👋 I'd like to discuss a project with your team.",
);
const WA_URL = `https://wa.me/${PHONE}?text=${MESSAGE}`;

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);
  const [hov, setHov] = useState(false);
  const [pulse, setPulse] = useState(true);

  // Fade in after 2s
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(t);
  }, []);

  // Stop pulse after first hover
  useEffect(() => {
    if (hov) Promise.resolve().then(() => setPulse(false));
  }, [hov]);

  // Show tooltip after 5s automatically, then hide after 4s
  useEffect(() => {
    const show = setTimeout(() => setTooltip(true), 5000);
    const hide = setTimeout(() => setTooltip(false), 9000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "32px",
        right: "32px",
        zIndex: "calc(var(--z-cursor) - 1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "12px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition:
          "opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)",
        pointerEvents: visible ? "all" : "none",
      }}
    >
      {/* ── Tooltip bubble ── */}
      <div
        style={{
          background: "#fff",
          color: "#111",
          borderRadius: "12px 12px 4px 12px",
          padding: "12px 16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          maxWidth: "220px",
          opacity: tooltip || hov ? 1 : 0,
          transform:
            tooltip || hov
              ? "translateY(0) scale(1)"
              : "translateY(6px) scale(0.96)",
          transition:
            "opacity 0.3s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
          pointerEvents: "none",
          position: "relative",
        }}
      >
        {/* WhatsApp green header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <WhatsAppIcon size={16} color="#fff" />
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "11px",
                fontWeight: 700,
                color: "#111",
                lineHeight: 1,
              }}
            >
              InspireMe Media
            </div>
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "9px",
                color: "#25D366",
                fontWeight: 600,
                marginTop: "2px",
              }}
            >
              ● Online now
            </div>
          </div>
        </div>

        {/* Message preview */}
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "12px",
            fontWeight: 400,
            color: "#444",
            lineHeight: 1.55,
          }}
        >
          Hi there! 👋 Chat with us on WhatsApp — we typically reply within
          minutes.
        </div>

        {/* Bubble tail */}
        <div
          style={{
            position: "absolute",
            bottom: "-8px",
            right: "18px",
            width: 0,
            height: 0,
            borderLeft: "8px solid transparent",
            borderRight: "0px solid transparent",
            borderTop: "8px solid #fff",
          }}
        />
      </div>

      {/* ── Main button ── */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        aria-label="Chat with us on WhatsApp"
        style={{
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          background: hov ? "#20ba5c" : "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: hov
            ? "0 8px 32px rgba(37,211,102,0.55)"
            : "0 4px 20px rgba(37,211,102,0.35)",
          transition:
            "background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
          transform: hov ? "scale(1.1)" : "scale(1)",
          cursor: "pointer",
          textDecoration: "none",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <WhatsAppIcon size={30} color="#fff" />

        {/* Pulse ring — stops after first hover */}
        {pulse && (
          <>
            <span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: "rgba(37,211,102,0.4)",
                animation: "waPulse1 2s ease-out infinite",
              }}
            />
            <span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: "rgba(37,211,102,0.2)",
                animation: "waPulse2 2s ease-out 0.5s infinite",
              }}
            />
          </>
        )}

        {/* Notification dot */}
        <span
          style={{
            position: "absolute",
            top: "3px",
            right: "3px",
            width: "13px",
            height: "13px",
            borderRadius: "50%",
            background: "var(--color-orange)",
            border: "2px solid #000",
            animation: "var(--animate-pulse-dot)",
          }}
        />
      </a>

      <style>{`
        @keyframes waPulse1 {
          0%   { transform: scale(1);   opacity: 0.7; }
          100% { transform: scale(2.0); opacity: 0; }
        }
        @keyframes waPulse2 {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @media (max-width: 640px) {
          /* Move up on mobile so it clears the nav */
          div[style*="bottom: 32px"][style*="right: 32px"] {
            bottom: 24px !important;
            right:  20px !important;
          }
        }
      `}</style>
    </div>
  );
}

// ── Official WhatsApp SVG icon ──
function WhatsAppIcon({ size = 24, color = "#fff" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
