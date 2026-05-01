"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useModal } from "../../lib/ModalContext";

const SERVICES = [
  {
    num: "01",
    title: "Branding & Design",
    tag: "Identity",
    href: "/services/branding",
    description:
      "We craft brand identities that go beyond logos — visual language, brand guidelines, packaging, and positioning that make your business unmistakable in any room.",
    deliverables: [
      "Brand Strategy",
      "Logo & Identity",
      "Guidelines",
      "Packaging",
      "Collateral",
    ],
  },
  {
    num: "02",
    title: "Web Development",
    tag: "Digital",
    href: "/services/web",
    description:
      "High-performance websites and web applications built for speed, conversion, and scale. Beautiful on the outside. Bulletproof on the inside.",
    deliverables: [
      "Custom Websites",
      "Web Apps",
      "E-commerce",
      "CMS",
      "Maintenance",
    ],
  },
  {
    num: "03",
    title: "Digital Marketing",
    tag: "Growth",
    href: "/services/marketing",
    description:
      "Full-funnel digital marketing ecosystems — social media, content strategy, email campaigns, and paid advertising that grow your audience and revenue simultaneously.",
    deliverables: [
      "Social Media",
      "Content Strategy",
      "Email Marketing",
      "Community",
      "Reporting",
    ],
  },
  {
    num: "04",
    title: "SEO & SEM",
    tag: "Search",
    href: "/services/seo",
    description:
      "We engineer search dominance through technical SEO, content optimization, and precision-targeted ad campaigns. Your competitors are ranking — so should you.",
    deliverables: [
      "Technical SEO",
      "Keyword Research",
      "Google Ads",
      "Local SEO",
      "Analytics",
    ],
  },
  {
    num: "05",
    title: "Printing & Production",
    tag: "Print",
    href: "/services/printing",
    description:
      "Premium print design and production that makes your brand as powerful offline as online — from business cards to large-format signage and branded merchandise.",
    deliverables: [
      "Business Cards",
      "Brochures",
      "Banners",
      "Signage",
      "Merchandise",
    ],
  },
  {
    num: "06",
    title: "Video Production",
    tag: "Film",
    href: "/services/video",
    description:
      "Cinematic brand films, social media content, commercials, and documentaries that stop the scroll and communicate your story with power and precision.",
    deliverables: [
      "Brand Films",
      "Commercials",
      "Social Content",
      "Documentaries",
      "Motion Graphics",
    ],
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const { openModal } = useModal(); // first row open by default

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
      { threshold: 0.06 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--color-deep)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          padding:
            "clamp(72px, 10vw, 140px) clamp(24px, 5vw, 80px) clamp(48px, 6vw, 80px)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "32px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Left */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "28px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition:
                "opacity 1s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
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
              What We Do
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              margin: 0,
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "clamp(48px, 7vw, 100px)",
                fontWeight: 200,
                color: "rgba(255,255,255,0.5)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(32px)",
                transition:
                  "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
              }}
            >
              Every Service.
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(48px, 7vw, 100px)",
                fontWeight: 900,
                color: "#fff",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(32px)",
                transition:
                  "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s",
              }}
            >
              One Vision.
            </span>
          </h2>
        </div>

        {/* Right — descriptor */}
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(13px, 1.2vw, 15px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.28)",
            lineHeight: 1.85,
            maxWidth: "300px",
            margin: 0,
            letterSpacing: "0.01em",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition:
              "opacity 1s cubic-bezier(0.16,1,0.3,1) 0.4s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.4s",
          }}
        >
          Six integrated disciplines. One agency that does it all — with the
          same standard of excellence across every deliverable.
        </p>
      </div>

      {/* ── Accordion list ── */}
      <div>
        {SERVICES.map((service, i) => (
          <ServiceRow
            key={service.num}
            service={service}
            index={i}
            isOpen={activeIdx === i}
            onToggle={() => setActiveIdx(activeIdx === i ? -1 : i)}
            visible={visible}
            delay={0.05 * i}
          />
        ))}
      </div>

      {/* ── Footer CTA ── */}
      <div
        style={{
          padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(15px, 1.8vw, 22px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.4)",
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Not sure which service you need?{" "}
          <span style={{ color: "#fff", fontWeight: 600 }}>
            Let&apos;s talk.
          </span>
        </p>

        <button
          onClick={openModal}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            padding: "16px 36px",
            background: "var(--color-orange)",
            color: "#fff",
            border: "none",
            borderRadius: "2px",
            cursor: "none",
            transition:
              "background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-orange-soft)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 16px 48px rgba(249,80,6,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--color-orange)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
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
    </section>
  );
}

// ── Individual service row ──
function ServiceRow({ service, index, isOpen, onToggle, visible, delay }) {
  const [hov, setHov] = useState(false);
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);

  // Measure content height for smooth animation
  useEffect(() => {
    if (bodyRef.current) {
      setHeight(bodyRef.current.scrollHeight);
    }
  }, [isOpen]);

  const active = isOpen || hov;

  return (
    <div
      onClick={onToggle}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        cursor: "pointer",
        position: "relative",
        background: isOpen
          ? "rgba(249,80,6,0.04)"
          : hov
            ? "rgba(255,255,255,0.015)"
            : "transparent",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `1s, 1s, 0.4s`,
        transitionTimingFunction: `cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease`,
        transitionDelay: `${delay}s, ${delay}s, 0s`,
      }}
    >
      {/* Orange left border — sweeps in when open */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "2px",
          background: "var(--color-orange)",
          transform: isOpen ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* ── Row header — always visible ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "80px 1fr auto auto",
          alignItems: "center",
          gap: "clamp(16px, 3vw, 40px)",
          padding: "clamp(24px, 3.5vw, 40px) clamp(24px, 5vw, 80px)",
        }}
      >
        {/* Number */}
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(11px, 1vw, 13px)",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: isOpen ? "var(--color-orange)" : "rgba(255,255,255,0.2)",
            transition: "color 0.3s ease",
          }}
        >
          {service.num}
        </span>

        {/* Title — massive */}
        <h3
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(26px, 4.5vw, 64px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: isOpen
              ? "#fff"
              : active
                ? "rgba(255,255,255,0.85)"
                : "rgba(255,255,255,0.55)",
            margin: 0,
            lineHeight: 1,
            transition: "color 0.35s ease",
          }}
        >
          {service.title}
        </h3>

        {/* Tag pill */}
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: isOpen ? "var(--color-orange)" : "rgba(255,255,255,0.18)",
            border: `1px solid ${isOpen ? "rgba(249,80,6,0.4)" : "rgba(255,255,255,0.08)"}`,
            padding: "6px 14px",
            borderRadius: "2px",
            transition: "color 0.3s ease, border-color 0.3s ease",
            whiteSpace: "nowrap",
          }}
          className="service-tag"
        >
          {service.tag}
        </span>

        {/* Arrow icon */}
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: `1px solid ${isOpen ? "rgba(249,80,6,0.4)" : "rgba(255,255,255,0.08)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition:
              "border-color 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s ease",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            background: isOpen ? "rgba(249,80,6,0.12)" : "transparent",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? "var(--color-orange)" : "rgba(255,255,255,0.3)"}
            strokeWidth="2"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
      </div>

      {/* ── Expandable body ── */}
      <div
        ref={bodyRef}
        style={{
          overflow: "hidden",
          maxHeight: isOpen ? `${height}px` : "0px",
          transition: "max-height 0.6s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "80px 1fr auto",
            gap: "clamp(16px, 3vw, 40px)",
            padding: "0 clamp(24px, 5vw, 80px) clamp(28px, 4vw, 48px)",
            alignItems: "start",
          }}
        >
          {/* Spacer to align with title */}
          <div />

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.85,
              margin: "0 0 28px",
              maxWidth: "560px",
              letterSpacing: "0.01em",
            }}
          >
            {service.description}
          </p>

          {/* CTA link */}
          <Link
            href={service.href}
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-orange)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              paddingTop: "4px",
              transition: "gap 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.gap = "16px";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.gap = "10px";
            }}
          >
            Explore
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
          </Link>
        </div>

        {/* Deliverables row */}
        <div
          style={{
            padding: "0 clamp(24px, 5vw, 80px) clamp(28px, 4vw, 48px)",
            paddingLeft: `calc(clamp(24px, 5vw, 80px) + 80px + clamp(16px, 3vw, 40px))`,
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {service.deliverables.map((d) => (
            <span
              key={d}
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "6px 14px",
                borderRadius: "2px",
              }}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile: hide tag on small screens */}
      <style>{`
        @media (max-width: 640px) {
          .service-tag { display: none !important; }
        }
      `}</style>
    </div>
  );
}
