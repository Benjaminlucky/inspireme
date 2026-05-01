"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    body: "We start with deep listening. Understanding your brand, goals, audience, and competition. No assumptions. Only clarity.",
    detail:
      "Brand audit · Competitor analysis · Stakeholder interviews · Market research",
  },
  {
    num: "02",
    title: "Strategize",
    body: "We map a complete creative and strategic roadmap — positioning, channels, timelines, and KPIs — before a single pixel is designed.",
    detail:
      "Brand positioning · Channel strategy · Creative brief · Project roadmap",
  },
  {
    num: "03",
    title: "Create",
    body: "Our multidisciplinary team brings the strategy to life with precision craft across all deliverables — from design to code to camera.",
    detail:
      "Visual design · Development · Content production · Quality assurance",
  },
  {
    num: "04",
    title: "Launch & Scale",
    body: "We don't disappear after delivery. We support your launch, monitor performance, and optimize continuously.",
    detail:
      "Deployment · Analytics setup · Performance review · Ongoing support",
  },
];

export default function Process() {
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

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(36px)",
    transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
          marginBottom: "clamp(64px, 9vw, 120px)",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "28px",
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
              How We Work
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              margin: 0,
              lineHeight: 0.9,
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
              Our Process Is as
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
              Refined as Our{" "}
              <span style={{ color: "var(--color-orange)" }}>Output.</span>
            </span>
          </h2>
        </div>

        {/* Step counter */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "4px",
            ...anim(0.4),
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(48px, 6vw, 80px)",
              fontWeight: 900,
              color: "var(--color-orange)",
              letterSpacing: "-0.05em",
              lineHeight: 1,
            }}
          >
            0{active + 1}
          </div>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            of 0{STEPS.length}
          </div>
        </div>
      </div>

      {/* ── Horizontal connector line ── */}
      <div
        style={{
          position: "relative",
          marginBottom: "0",
          ...anim(0.35),
        }}
      >
        {/* Track */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "0",
            right: "0",
            height: "1px",
            background: "rgba(255,255,255,0.06)",
            zIndex: 0,
          }}
        />

        {/* Fill — progress */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "0",
            height: "1px",
            background: "var(--color-orange)",
            zIndex: 1,
            width: `${(active / (STEPS.length - 1)) * 100}%`,
            transition: "width 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}
        />

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${STEPS.length}, 1fr)`,
            position: "relative",
            zIndex: 2,
          }}
          className="process-steps"
        >
          {STEPS.map((step, i) => (
            <ProcessStep
              key={step.num}
              step={step}
              index={i}
              isActive={i === active}
              isPast={i < active}
              onClick={() => setActive(i)}
              visible={visible}
              totalSteps={STEPS.length}
            />
          ))}
        </div>
      </div>

      {/* ── Active step detail panel ── */}
      <div
        style={{
          marginTop: "clamp(48px, 6vw, 80px)",
          padding: "clamp(32px, 4vw, 52px) clamp(28px, 4vw, 52px)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "4px",
          background: "rgba(249,80,6,0.04)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px, 5vw, 80px)",
          alignItems: "center",
          ...anim(0.5),
        }}
        className="process-detail"
      >
        {/* Left — text */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--color-orange)",
              marginBottom: "20px",
              opacity: 0.7,
            }}
          >
            Step {STEPS[active].num}
          </div>

          <h3
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(28px, 3.5vw, 48px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: "0 0 20px",
            }}
          >
            {STEPS[active].title}
          </h3>

          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.85,
              margin: 0,
              letterSpacing: "0.01em",
              maxWidth: "420px",
            }}
          >
            {STEPS[active].body}
          </p>
        </div>

        {/* Right — deliverables */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.25)",
              marginBottom: "20px",
            }}
          >
            Deliverables
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {STEPS[active].detail.split(" · ").map((item, i) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  opacity: 0,
                  animation: `fadeUp 0.5s ease ${i * 0.08}s forwards`,
                }}
              >
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--color-orange)",
                    flexShrink: 0,
                    opacity: 0.7,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(13px, 1.2vw, 15px)",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Navigation arrows ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginTop: "40px",
          ...anim(0.6),
        }}
      >
        <NavBtn
          onClick={() => setActive(Math.max(0, active - 1))}
          disabled={active === 0}
          dir="prev"
        />
        <NavBtn
          onClick={() => setActive(Math.min(STEPS.length - 1, active + 1))}
          disabled={active === STEPS.length - 1}
          dir="next"
        />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .process-steps  { grid-template-columns: 1fr !important; }
          .process-detail { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ProcessStep({
  step,
  index,
  isActive,
  isPast,
  onClick,
  visible,
  totalSteps,
}) {
  const [hov, setHov] = useState(false);
  const lit = isActive || hov;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        paddingTop: "0",
        paddingRight: index < totalSteps - 1 ? "clamp(16px, 3vw, 48px)" : 0,
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.9s ease ${0.35 + index * 0.1}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.35 + index * 0.1}s`,
      }}
    >
      {/* Step dot */}
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: `1px solid ${isActive ? "var(--color-orange)" : isPast ? "var(--color-orange)" : "rgba(255,255,255,0.1)"}`,
          background: isActive
            ? "var(--color-orange)"
            : isPast
              ? "rgba(249,80,6,0.2)"
              : "rgba(255,255,255,0.03)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "clamp(20px, 3vw, 36px)",
          transition: "all 0.4s ease",
          flexShrink: 0,
        }}
      >
        {isPast ? (
          // Checkmark for past steps
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-orange)"
            strokeWidth="2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "12px",
              fontWeight: 800,
              color: isActive ? "#fff" : "rgba(255,255,255,0.25)",
              letterSpacing: "0.05em",
              transition: "color 0.3s ease",
            }}
          >
            {step.num}
          </span>
        )}
      </div>

      {/* Step title */}
      <h4
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(16px, 2vw, 24px)",
          fontWeight: 800,
          color: lit ? "#fff" : "rgba(255,255,255,0.35)",
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          margin: "0 0 10px",
          transition: "color 0.3s ease",
        }}
      >
        {step.title}
      </h4>

      {/* Short descriptor — desktop only */}
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(11px, 1vw, 13px)",
          fontWeight: 300,
          color: lit ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.15)",
          lineHeight: 1.7,
          margin: 0,
          letterSpacing: "0.01em",
          transition: "color 0.3s ease",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {step.body}
      </p>
    </div>
  );
}

function NavBtn({ onClick, disabled, dir }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        border: `1px solid ${disabled ? "rgba(255,255,255,0.06)" : hov ? "var(--color-orange)" : "rgba(255,255,255,0.12)"}`,
        background: hov && !disabled ? "rgba(249,80,6,0.1)" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.3s ease",
        opacity: disabled ? 0.3 : 1,
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke={
          hov && !disabled ? "var(--color-orange)" : "rgba(255,255,255,0.4)"
        }
        strokeWidth="2"
        style={{ transform: dir === "prev" ? "rotate(180deg)" : "none" }}
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}
