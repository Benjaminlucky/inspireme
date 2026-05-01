"use client";

import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "InspireMe didn't just redesign our website — they redesigned how our customers see us. Within 3 months, our leads doubled. The ROI has been extraordinary.",
    name: "Chukwuemeka Obi",
    role: "CEO, Obi & Partners Consulting",
    service: "Web Development",
    initial: "CO",
  },
  {
    quote:
      "From our brand identity to our social content, InspireMe gave us a voice our audience finally connects with. Our engagement tripled in under 60 days.",
    name: "Adaeze Nwosu",
    role: "Founder, Adaeze Beauty Studio",
    service: "Branding & Marketing",
    initial: "AN",
  },
  {
    quote:
      "The brand film they produced has been our single most powerful sales tool. It does the selling for us — before we even get on a call. World-class work.",
    name: "Biodun Adeyemi",
    role: "MD, Horizon Real Estate Group",
    service: "Video Production",
    initial: "BA",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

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
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Auto-cycle
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [visible]);

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(36px)",
    transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--color-deep)",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)",
      }}
    >
      {/* ── Section label ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "clamp(52px, 7vw, 80px)",
          ...anim(0.1),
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
          Client Stories
        </span>
      </div>

      {/* ── Header row ── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "32px",
          marginBottom: "clamp(60px, 8vw, 100px)",
        }}
      >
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
              fontSize: "clamp(40px, 6vw, 86px)",
              fontWeight: 200,
              color: "rgba(255,255,255,0.45)",
              ...anim(0.2),
            }}
          >
            The Proof Is In
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(40px, 6vw, 86px)",
              fontWeight: 900,
              color: "#fff",
              ...anim(0.3),
            }}
          >
            The People{" "}
            <span style={{ color: "var(--color-orange)" }}>
              We&apos;ve Helped.
            </span>
          </span>
        </h2>

        {/* Navigation dots */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            ...anim(0.4),
          }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
              style={{
                width: i === active ? "28px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background:
                  i === active
                    ? "var(--color-orange)"
                    : "rgba(255,255,255,0.2)",
                border: "none",
                cursor: "pointer",
                transition:
                  "width 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Active testimonial — large featured quote ── */}
      <div
        style={{
          marginBottom: "clamp(40px, 6vw, 72px)",
          ...anim(0.35),
        }}
      >
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.name}
            style={{
              display: i === active ? "block" : "none",
            }}
          >
            {/* Large quote mark */}
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(80px, 12vw, 160px)",
                fontWeight: 900,
                color: "var(--color-orange)",
                lineHeight: 0.6,
                marginBottom: "24px",
                opacity: 0.2,
                letterSpacing: "-0.05em",
                userSelect: "none",
              }}
            >
              &ldquo;
            </div>

            {/* Quote text */}
            <blockquote
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(22px, 3.5vw, 48px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.75)",
                lineHeight: 1.4,
                letterSpacing: "-0.02em",
                margin: "0 0 44px",
                maxWidth: "920px",
                animation: "fadeIn 0.6s ease forwards",
              }}
            >
              {t.quote}
            </blockquote>

            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Avatar */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, var(--color-orange), #cc2200)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#fff",
                  flexShrink: 0,
                  letterSpacing: "-0.02em",
                }}
              >
                {t.initial}
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(14px, 1.4vw, 17px)",
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: "-0.01em",
                    marginBottom: "4px",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {t.role}
                </div>
              </div>

              {/* Divider */}
              <div
                style={{
                  width: "1px",
                  height: "36px",
                  background: "rgba(255,255,255,0.08)",
                  margin: "0 8px",
                }}
              />

              {/* Service tag */}
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                  opacity: 0.7,
                }}
              >
                {t.service}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Three cards row — all testimonials, smaller ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "rgba(255,255,255,0.04)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
        className="testimonial-cards"
      >
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard
            key={t.name}
            testimonial={t}
            index={i}
            active={i === active}
            onClick={() => setActive(i)}
            visible={visible}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .testimonial-cards { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function TestimonialCard({ testimonial, index, active, onClick, visible }) {
  const [hov, setHov] = useState(false);
  const lit = active || hov;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(28px, 3.5vw, 44px) clamp(24px, 3vw, 40px)",
        background: active
          ? "rgba(249,80,6,0.06)"
          : hov
            ? "rgba(255,255,255,0.02)"
            : "var(--color-deep)",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${0.5 + index * 0.1}s`,
        transitionProperty: "opacity, transform, background",
        transitionDuration: "0.9s, 0.9s, 0.4s",
        transitionTimingFunction:
          "cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease",
      }}
    >
      {/* Active top border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "var(--color-orange)",
          transform: active ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Stars */}
      <div
        style={{
          display: "flex",
          gap: "3px",
          marginBottom: "16px",
        }}
      >
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="var(--color-orange)"
            opacity={active ? 1 : 0.35}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* Short quote */}
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(12px, 1.1vw, 14px)",
          fontWeight: 300,
          fontStyle: "italic",
          color: lit ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.28)",
          lineHeight: 1.75,
          margin: "0 0 24px",
          letterSpacing: "0.01em",
          transition: "color 0.3s ease",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: active
              ? "linear-gradient(135deg, var(--color-orange), #cc2200)"
              : "rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 800,
            color: active ? "#fff" : "rgba(255,255,255,0.3)",
            flexShrink: 0,
            transition: "background 0.4s ease, color 0.4s ease",
          }}
        >
          {testimonial.initial}
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "12px",
              fontWeight: 700,
              color: lit ? "#fff" : "rgba(255,255,255,0.45)",
              letterSpacing: "-0.01em",
              transition: "color 0.3s ease",
              marginBottom: "2px",
            }}
          >
            {testimonial.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "0.02em",
            }}
          >
            {testimonial.role}
          </div>
        </div>
      </div>
    </div>
  );
}
