"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useModal } from "../../lib/ModalContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { openModal } = useModal();

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape to close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = useCallback(() => setMenuOpen((prev) => !prev), []);
  const close = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      {/* ── Main nav bar ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "var(--spacing-nav)",
          zIndex: "var(--z-nav)",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(20px, 4vw, 52px)",
          transition:
            "background 0.5s ease, border-color 0.5s ease, backdrop-filter 0.5s ease",
          background: scrolled ? "rgba(0,0,0,0.90)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-w-site)",
            width: "100%",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            onClick={close}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                background: "var(--color-orange)",
                borderRadius: "50%",
                display: "inline-block",
                flexShrink: 0,
                animation: "var(--animate-pulse-dot)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "16px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#fff",
                lineHeight: 1,
              }}
            >
              Inspire<span style={{ color: "var(--color-orange)" }}>Me</span>
            </span>
          </Link>

          {/* ── Desktop links ── */}
          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: "40px" }}>
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href}>
                  {link.label}
                </NavLink>
              ))}

              {/* Orange CTA button */}
              <DesktopCTA onClick={openModal} />
            </div>
          )}

          {/* ── Mobile hamburger ── */}
          {isMobile && <Hamburger open={menuOpen} onToggle={toggle} />}
        </div>
      </nav>

      {/* ── Mobile fullscreen menu ── */}
      {isMobile && (
        <MobileMenu
          open={menuOpen}
          onClose={close}
          onOpenModal={() => {
            close();
            openModal();
          }}
        />
      )}
    </>
  );
}

// ── Desktop orange CTA ──
function DesktopCTA({ onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#fff",
        background: hov ? "var(--color-orange-soft)" : "var(--color-orange)",
        padding: "11px 24px",
        border: "none",
        borderRadius: "2px",
        cursor: "none",
        transition:
          "background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease",
        transform: hov ? "translateY(-1px)" : "translateY(0)",
        boxShadow: hov ? "0 8px 24px rgba(249,80,6,0.4)" : "none",
      }}
    >
      Start Project
    </button>
  );
}

// ── Hamburger icon ──
function Hamburger({ open, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "6px",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "8px",
        zIndex: "calc(var(--z-nav) + 10)",
        position: "relative",
      }}
    >
      <span
        style={{
          display: "block",
          width: "26px",
          height: "1.5px",
          background: open ? "var(--color-orange)" : "#fff",
          borderRadius: "2px",
          transformOrigin: "center",
          transform: open ? "translateY(7.5px) rotate(45deg)" : "none",
          transition:
            "transform 0.35s cubic-bezier(0.16,1,0.3,1), background 0.25s ease",
        }}
      />
      <span
        style={{
          display: "block",
          width: "18px",
          height: "1.5px",
          background: "var(--color-orange)",
          borderRadius: "2px",
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "none",
          transition: "transform 0.25s ease, opacity 0.25s ease",
        }}
      />
      <span
        style={{
          display: "block",
          width: "26px",
          height: "1.5px",
          background: open ? "var(--color-orange)" : "#fff",
          borderRadius: "2px",
          transformOrigin: "center",
          transform: open ? "translateY(-7.5px) rotate(-45deg)" : "none",
          transition:
            "transform 0.35s cubic-bezier(0.16,1,0.3,1), background 0.25s ease",
        }}
      />
    </button>
  );
}

// ── Mobile fullscreen overlay ──
function MobileMenu({ open, onClose, onOpenModal }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: "calc(var(--z-nav) - 1)",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px clamp(24px, 6vw, 60px)",
        opacity: open ? 1 : 0,
        visibility: open ? "visible" : "hidden",
        transition:
          "opacity 0.45s cubic-bezier(0.16,1,0.3,1), visibility 0.45s",
        overflowY: "auto",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Decorative orange top line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background:
            "linear-gradient(to right, var(--color-orange) 0%, transparent 60%)",
          opacity: open ? 1 : 0,
          transition: "opacity 0.4s ease 0.2s",
        }}
      />

      {/* Nav links */}
      <nav style={{ width: "100%", marginBottom: "52px" }}>
        {NAV_LINKS.map((link, i) => (
          <MobileNavLink
            key={link.href}
            href={link.href}
            open={open}
            delay={0.1 + i * 0.07}
            onClick={onClose}
          >
            {link.label}
          </MobileNavLink>
        ))}
      </nav>

      {/* CTA */}
      <div
        style={{
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(16px)",
          transition: `opacity 0.5s ease ${0.1 + NAV_LINKS.length * 0.07}s, transform 0.5s ease ${0.1 + NAV_LINKS.length * 0.07}s`,
        }}
      >
        <button
          onClick={onOpenModal}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            padding: "16px 36px",
            background: "var(--color-orange)",
            color: "#fff",
            border: "none",
            borderRadius: "2px",
            cursor: "pointer",
          }}
        >
          Start a Project
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Social links */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "clamp(24px, 6vw, 60px)",
          display: "flex",
          gap: "28px",
          opacity: open ? 1 : 0,
          transition: `opacity 0.5s ease ${0.1 + (NAV_LINKS.length + 1) * 0.07}s`,
        }}
      >
        {["Instagram", "LinkedIn", "Twitter", "YouTube"].map((s) => (
          <MobileSocialLink key={s} label={s} />
        ))}
      </div>
    </div>
  );
}

function MobileNavLink({ href, open, delay, onClick, children }) {
  const [hov, setHov] = useState(false);
  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "block",
        fontFamily: "var(--font-montserrat)",
        fontSize: "clamp(36px, 9vw, 64px)",
        fontWeight: 800,
        letterSpacing: "-0.03em",
        color: hov ? "var(--color-orange)" : "#fff",
        textDecoration: "none",
        lineHeight: 1.1,
        paddingBottom: "16px",
        marginBottom: "8px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        opacity: open ? 1 : 0,
        transform: open ? "translateX(0)" : "translateX(-24px)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}s, color 0.2s ease`,
      }}
    >
      {children}
    </Link>
  );
}

function MobileSocialLink({ label }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href="#"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: 500,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.25)",
        textDecoration: "none",
        transition: "color 0.2s ease",
      }}
    >
      {label}
    </a>
  );
}

function NavLink({ href, children }) {
  const [hov, setHov] = useState(false);
  return (
    <Link
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: hov ? "#fff" : "rgba(255,255,255,0.4)",
        textDecoration: "none",
        transition: "color 0.25s ease",
        position: "relative",
        paddingBottom: "3px",
      }}
    >
      {children}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "1px",
          width: hov ? "100%" : "0%",
          background: "var(--color-orange)",
          transition: "width 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
    </Link>
  );
}
