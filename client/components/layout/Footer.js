"use client";

import { useState } from "react";
import Link from "next/link";
import { useModal } from "../../lib/ModalContext";

const SERVICES = [
  { label: "Branding & Design", href: "/services/branding" },
  { label: "Web Development", href: "/services/web" },
  { label: "Digital Marketing", href: "/services/marketing" },
  { label: "SEO & SEM", href: "/services/seo" },
  { label: "Printing & Production", href: "/services/printing" },
  { label: "Video Production", href: "/services/video" },
];

const COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Facebook", href: "#" },
];

export default function Footer() {
  const { openModal } = useModal();
  return (
    <footer
      style={{
        background: "var(--color-deep)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Top CTA band ── */}
      <div
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        <div style={{ maxWidth: "560px" }}>
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(36px, 5.5vw, 76px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
              color: "#fff",
              margin: "0 0 24px",
            }}
          >
            Ready to Build Something
            <br />
            <span style={{ color: "var(--color-orange)" }}>
              the World Won&apos;t Forget?
            </span>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.3vw, 16px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.3)",
              lineHeight: 1.8,
              margin: 0,
              letterSpacing: "0.01em",
            }}
          >
            Your brand deserves more than average. Let&apos;s build something
            extraordinary together — no commitment, just a focused conversation.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            alignItems: "flex-start",
          }}
        >
          <button
            onClick={openModal}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "var(--font-montserrat)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              padding: "18px 40px",
              background: "var(--color-orange)",
              color: "#fff",
              border: "none",
              borderRadius: "2px",
              cursor: "none",
              transition:
                "background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-orange-soft)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 16px 48px rgba(249,80,6,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-orange)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Schedule a Free Call
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <Link
            href="/portfolio"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-montserrat)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: "rgba(255,255,255,0.3)",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.3)";
            }}
          >
            View Our Work →
          </Link>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div
        style={{
          padding: "clamp(60px, 7vw, 80px) clamp(24px, 5vw, 80px)",
          display: "grid",
          gridTemplateColumns: "1.8fr 1fr 1fr",
          gap: "clamp(40px, 6vw, 100px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
        className="footer-grid"
      >
        {/* ── Brand column ── */}
        <div>
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                background: "var(--color-orange)",
                borderRadius: "50%",
                display: "inline-block",
                animation: "var(--animate-pulse-dot)",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: "#fff",
              }}
            >
              Inspire<span style={{ color: "var(--color-orange)" }}>Me</span>
            </span>
          </Link>

          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "13px",
              fontWeight: 300,
              color: "rgba(255,255,255,0.28)",
              lineHeight: 1.85,
              margin: "0 0 36px",
              maxWidth: "320px",
              letterSpacing: "0.01em",
            }}
          >
            A full-service creative agency helping ambitious brands grow through
            world-class design, technology, marketing, and storytelling.
          </p>

          {/* Contact details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "36px",
            }}
          >
            {[
              { icon: "📍", text: "Lagos, Nigeria" },
              { icon: "📧", text: "hello@inspirememedianetworks.com" },
              { icon: "📞", text: "+234 000 000 0000" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <span
                  style={{ fontSize: "13px", flexShrink: 0, marginTop: "1px" }}
                >
                  {item.icon}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.01em",
                    lineHeight: 1.5,
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {SOCIALS.map((s) => (
              <FooterLink key={s.label} href={s.href} small>
                {s.label}
              </FooterLink>
            ))}
          </div>
        </div>

        {/* ── Services column ── */}
        <div>
          <FooterColTitle>Services</FooterColTitle>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {SERVICES.map((s) => (
              <FooterLink key={s.label} href={s.href}>
                {s.label}
              </FooterLink>
            ))}
          </div>
        </div>

        {/* ── Company column ── */}
        <div>
          <FooterColTitle>Company</FooterColTitle>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              marginBottom: "40px",
            }}
          >
            {COMPANY.map((c) => (
              <FooterLink key={c.label} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </div>

          {/* Business hours */}
          <div
            style={{
              padding: "20px",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "4px",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-orange)",
                marginBottom: "10px",
                opacity: 0.8,
              }}
            >
              Hours
            </div>
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "12px",
                fontWeight: 300,
                color: "rgba(255,255,255,0.25)",
                lineHeight: 1.7,
                letterSpacing: "0.01em",
              }}
            >
              Monday – Friday
              <br />
              9:00 AM – 6:00 PM WAT
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        style={{
          padding: "clamp(20px, 3vw, 28px) clamp(24px, 5vw, 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 400,
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.06em",
          }}
        >
          © {new Date().getFullYear()} InspireMe Media Networks. All Rights
          Reserved.
        </span>

        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {["Privacy Policy", "Terms of Service"].map((label) => (
            <FooterLink key={label} href="#" small>
              {label}
            </FooterLink>
          ))}
        </div>
      </div>

      {/* Decorative large background text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-20px",
          left: "clamp(24px, 5vw, 80px)",
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(80px, 14vw, 200px)",
          fontWeight: 900,
          color: "rgba(255,255,255,0.018)",
          letterSpacing: "-0.05em",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        InspireMe
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

function FooterColTitle({ children }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.25em",
        textTransform: "uppercase",
        color: "#fff",
        marginBottom: "24px",
        opacity: 0.6,
      }}
    >
      {children}
    </div>
  );
}

function FooterLink({ href, children, small }) {
  const [hov, setHov] = useState(false);
  return (
    <Link
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: small ? "10px" : "12px",
        fontWeight: small ? 500 : 400,
        letterSpacing: small ? "0.12em" : "0.02em",
        textTransform: small ? "uppercase" : "none",
        color: hov ? "#fff" : "rgba(255,255,255,0.25)",
        textDecoration: "none",
        transition: "color 0.25s ease",
        display: "inline-block",
      }}
    >
      {children}
    </Link>
  );
}
