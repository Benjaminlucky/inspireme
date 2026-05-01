"use client";

import { useState } from "react";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com/inspirememedia",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/inspirememedianetworks",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/inspiremeng",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@inspirememedia",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#000" />
      </svg>
    ),
  },
];

export default function ContactInfo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
      {/* ── Office card ── */}
      <InfoCard>
        <CardLabel>Our Office</CardLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <InfoRow
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-orange)"
                strokeWidth="1.8"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            }
            label="Address"
            value="Lagos, Nigeria"
            sub="(Full address upon appointment)"
          />
          <InfoRow
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-orange)"
                strokeWidth="1.8"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
              </svg>
            }
            label="Phone"
            value="+234 902 135 9415"
            href="tel:+2349021359415"
          />
          <InfoRow
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-orange)"
                strokeWidth="1.8"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            }
            label="Email"
            value="hello@inspirememedianetworks.com"
            href="mailto:hello@inspirememedianetworks.com"
            truncate
          />
        </div>
      </InfoCard>

      {/* ── Business hours ── */}
      <InfoCard>
        <CardLabel>Business Hours</CardLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            {
              day: "Monday – Friday",
              hours: "9:00 AM – 6:00 PM WAT",
              active: true,
            },
            { day: "Saturday", hours: "10:00 AM – 2:00 PM WAT", active: true },
            { day: "Sunday", hours: "Closed", active: false },
          ].map((row) => (
            <div
              key={row.day}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: row.active
                    ? "rgba(255,255,255,0.55)"
                    : "rgba(255,255,255,0.2)",
                  letterSpacing: "0.02em",
                }}
              >
                {row.day}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: row.active
                    ? "rgba(255,255,255,0.75)"
                    : "rgba(255,255,255,0.2)",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                {row.hours}
              </span>
            </div>
          ))}
        </div>

        {/* Online status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "16px",
            padding: "10px 14px",
            background: "rgba(37,211,102,0.06)",
            border: "1px solid rgba(37,211,102,0.15)",
            borderRadius: "4px",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#25D366",
              display: "inline-block",
              animation: "var(--animate-pulse-dot)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "11px",
              fontWeight: 600,
              color: "rgba(37,211,102,0.9)",
              letterSpacing: "0.08em",
            }}
          >
            Available on WhatsApp now
          </span>
        </div>
      </InfoCard>

      {/* ── Social links ── */}
      <InfoCard>
        <CardLabel>Follow Us</CardLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {SOCIALS.map((s) => (
            <SocialRow key={s.label} social={s} />
          ))}
        </div>
      </InfoCard>

      {/* ── Quick response promise ── */}
      <div
        style={{
          padding: "clamp(24px, 3vw, 36px)",
          background: "var(--color-orange)",
          borderRadius: "4px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* BG text */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-10px",
            right: "-10px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "80px",
            fontWeight: 900,
            color: "rgba(0,0,0,0.1)",
            lineHeight: 1,
            letterSpacing: "-0.05em",
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          24h
        </div>

        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
            marginBottom: "12px",
          }}
        >
          Our Promise
        </div>
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(16px, 2vw, 22px)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.02em",
            lineHeight: 1.25,
            position: "relative",
            zIndex: 1,
          }}
        >
          We respond to every enquiry within 24 business hours. Always.
        </div>
      </div>
    </div>
  );
}

// ── Sub-components ──

function InfoCard({ children }) {
  return (
    <div
      style={{
        padding: "clamp(24px, 3vw, 36px)",
        background: "var(--color-surface)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "4px",
      }}
    >
      {children}
    </div>
  );
}

function CardLabel({ children }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.25em",
        textTransform: "uppercase",
        color: "var(--color-orange)",
        marginBottom: "20px",
        opacity: 0.8,
      }}
    >
      {children}
    </div>
  );
}

function InfoRow({ icon, label, value, href, sub, truncate }) {
  const [hov, setHov] = useState(false);

  const text = (
    <span
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "clamp(12px, 1.1vw, 14px)",
        fontWeight: href ? 500 : 400,
        color: href
          ? hov
            ? "var(--color-orange)"
            : "rgba(255,255,255,0.65)"
          : "rgba(255,255,255,0.55)",
        letterSpacing: "0.01em",
        transition: "color 0.2s ease",
        wordBreak: truncate ? "break-all" : "normal",
      }}
    >
      {value}
    </span>
  );

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
      <div style={{ flexShrink: 0, marginTop: "2px" }}>{icon}</div>
      <div>
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
            marginBottom: "4px",
          }}
        >
          {label}
        </div>
        {href ? (
          <a
            href={href}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{ textDecoration: "none", display: "block" }}
          >
            {text}
          </a>
        ) : (
          text
        )}
        {sub && (
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              color: "rgba(255,255,255,0.2)",
              marginTop: "2px",
              letterSpacing: "0.02em",
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

function SocialRow({ social }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "11px 14px",
        borderRadius: "4px",
        background: hov ? "rgba(249,80,6,0.06)" : "transparent",
        transition: "background 0.25s ease",
        textDecoration: "none",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)",
          transition: "color 0.25s ease",
          flexShrink: 0,
        }}
      >
        {social.icon}
      </span>
      <span
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "12px",
          fontWeight: hov ? 600 : 400,
          color: hov ? "#fff" : "rgba(255,255,255,0.4)",
          letterSpacing: "0.04em",
          transition: "color 0.25s ease, font-weight 0.2s ease",
        }}
      >
        {social.label}
      </span>
      <svg
        style={{
          marginLeft: "auto",
          opacity: hov ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-orange)"
        strokeWidth="2"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  );
}
