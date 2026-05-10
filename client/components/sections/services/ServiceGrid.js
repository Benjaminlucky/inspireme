"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SERVICES = [
  {
    num: "01",
    title: "Branding & Design",
    tagline: "Identity that commands respect.",
    body: "We craft brand identities that go beyond logos — from visual language and brand guidelines to packaging, positioning, and personality.",
    href: "/services/branding",
    tags: [
      "Brand Strategy",
      "Logo Design",
      "Visual Identity",
      "Guidelines",
      "Packaging",
    ],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M12 2l3.09 8.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Web Development",
    tagline: "Websites that work as hard as you do.",
    body: "High-performance websites and web applications built for speed, conversion, and scale. Beautiful on the outside. Bulletproof on the inside.",
    href: "/services/web",
    tags: ["Custom Websites", "Web Apps", "E-commerce", "CMS", "Performance"],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Digital Marketing",
    tagline: "Reach. Engage. Convert. Repeat.",
    body: "Full-funnel digital marketing ecosystems — social media, content strategy, email campaigns, and paid advertising that grow your revenue.",
    href: "/services/marketing",
    tags: [
      "Social Media",
      "Content Strategy",
      "Email Marketing",
      "Paid Ads",
      "Analytics",
    ],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "SEO & SEM",
    tagline: "Be found first. Always.",
    body: "We engineer search dominance through technical SEO, content optimization, and precision-targeted Google and Meta ad campaigns.",
    href: "/services/seo",
    tags: [
      "Technical SEO",
      "Keyword Research",
      "Google Ads",
      "Meta Ads",
      "Local SEO",
    ],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Printing & Production",
    tagline: "Make it tangible. Make it unforgettable.",
    body: "Premium print design and production that makes your brand as powerful offline as online — from business cards to large-format signage.",
    href: "/services/printing",
    tags: [
      "Business Cards",
      "Brochures",
      "Banners",
      "Branded Merch",
      "Signage",
    ],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Video Production",
    tagline: "Stories that stop the scroll.",
    body: "Cinematic brand films, social media content, commercials, and documentaries that captivate audiences and tell your story with power.",
    href: "/services/video",
    tags: [
      "Brand Films",
      "Commercials",
      "Social Content",
      "Documentaries",
      "Motion Graphics",
    ],
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
];

export default function ServicesGrid() {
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
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--color-deep)" }}>
      {SERVICES.map((service, i) => (
        <ServiceRow
          key={service.num}
          service={service}
          index={i}
          visible={visible}
          last={i === SERVICES.length - 1}
        />
      ))}
    </section>
  );
}

function ServiceRow({ service, index, visible, last }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.06)",
        background: hov ? "rgba(249,80,6,0.03)" : "transparent",
        transition: "background 0.4s ease",
        position: "relative",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `0.9s, 0.9s, 0.4s`,
        transitionTimingFunction:
          "cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease",
        transitionDelay: `${0.05 * index}s, ${0.05 * index}s, 0s`,
      }}
    >
      {/* Left orange border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "2px",
          background: "var(--color-orange)",
          transform: hov ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          padding: "clamp(40px, 5vw, 64px) clamp(24px, 5vw, 80px)",
          display: "grid",
          gridTemplateColumns: "72px 1fr 1fr auto",
          gap: "clamp(20px, 3vw, 48px)",
          alignItems: "center",
        }}
        className="service-row-grid"
      >
        {/* Number */}
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.2)",
            transition: "color 0.3s ease",
          }}
        >
          {service.num}
        </span>

        {/* Left — icon + title + tagline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(16px, 2vw, 28px)",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              flexShrink: 0,
              borderRadius: "10px",
              background: hov ? "rgba(249,80,6,0.1)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${hov ? "rgba(249,80,6,0.25)" : "rgba(255,255,255,0.06)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)",
              transition: "all 0.35s ease",
            }}
          >
            {service.icon}
          </div>
          <div>
            <h2
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(20px, 2.5vw, 30px)",
                fontWeight: 800,
                color: hov ? "#fff" : "rgba(255,255,255,0.75)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                margin: "0 0 6px",
                transition: "color 0.3s ease",
              }}
            >
              {service.title}
            </h2>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "12px",
                fontStyle: "italic",
                color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.28)",
                margin: 0,
                letterSpacing: "0.02em",
                transition: "color 0.3s ease",
              }}
            >
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Right — body + tags */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(12px, 1.1vw, 14px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.32)",
              lineHeight: 1.8,
              margin: "0 0 16px",
              letterSpacing: "0.01em",
            }}
          >
            {service.body}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {service.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  padding: "4px 10px",
                  borderRadius: "2px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Arrow CTA */}
        <Link
          href={service.href}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: `1px solid ${hov ? "var(--color-orange)" : "rgba(255,255,255,0.1)"}`,
            background: hov ? "rgba(249,80,6,0.1)" : "transparent",
            color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.3)",
            textDecoration: "none",
            transition: "all 0.3s ease",
            flexShrink: 0,
          }}
          aria-label={`Learn more about ${service.title}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{
              transform: hov ? "rotate(-45deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
            }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
