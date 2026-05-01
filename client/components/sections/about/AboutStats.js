"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  {
    value: 200,
    suffix: "+",
    prefix: "",
    label: "Brands Transformed",
    context:
      "From Lagos startups to established enterprises — each one received the same standard of excellence.",
  },
  {
    value: 8,
    suffix: "+",
    prefix: "",
    label: "Years of Excellence",
    context:
      "Eight years of refining our craft, our process, and our ability to deliver results that compound over time.",
  },
  {
    value: 50,
    suffix: "+",
    prefix: "",
    label: "Industries Served",
    context:
      "Real estate, beauty, logistics, tech, hospitality — great creative transcends category.",
  },
  {
    value: 98,
    suffix: "%",
    prefix: "",
    label: "Client Retention Rate",
    context:
      "Our clients stay. Not because of contracts — because of the results we consistently deliver.",
  },
  {
    value: 2,
    suffix: "B+",
    prefix: "₦",
    label: "Revenue Generated for Clients",
    context:
      "The truest measure of our impact isn't how we look — it's how our clients' businesses grow.",
  },
];

export default function AboutStats() {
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
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--color-deep)",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "clamp(52px, 7vw, 80px)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition:
              "opacity 1s ease 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          <div
            style={{
              width: visible ? "32px" : "0px",
              height: "1px",
              background: "var(--color-orange)",
              transition: "width 0.9s ease 0.3s",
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
            By the Numbers
          </span>
        </div>

        {/* Stats — two column layout: big number left, context right */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {STATS.map((stat, i) => (
            <StatRow
              key={stat.label}
              stat={stat}
              index={i}
              visible={visible}
              last={i === STATS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatRow({ stat, index, visible, last }) {
  const [count, setCount] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const [hov, setHov] = useState(false);

  useEffect(() => {
    if (!visible || triggered) return;
    setTriggered(true);
    const delay = index * 150;
    const timer = setTimeout(() => {
      const duration = 1600;
      const steps = 60;
      const interval = duration / steps;
      const increment = stat.value / steps;
      let current = 0;
      const tick = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          setCount(stat.value);
          clearInterval(tick);
        } else {
          setCount(Math.floor(current));
        }
      }, interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [visible, triggered, stat.value, index]);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: "clamp(32px, 5vw, 80px)",
        alignItems: "center",
        padding: "clamp(32px, 4vw, 52px) 0",
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.06)",
        background: hov ? "rgba(249,80,6,0.02)" : "transparent",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-24px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `0.9s, 0.9s, 0.4s`,
        transitionTimingFunction: `cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease`,
        transitionDelay: `${0.1 + index * 0.1}s, ${0.1 + index * 0.1}s, 0s`,
        borderRadius: "4px",
        padding: "clamp(28px, 3.5vw, 44px) clamp(12px, 2vw, 24px)",
      }}
      className="stat-row"
    >
      {/* Left — big number */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(48px, 7vw, 96px)",
            fontWeight: 900,
            color: hov ? "var(--color-orange)" : "#fff",
            letterSpacing: "-0.05em",
            lineHeight: 1,
            transition: "color 0.35s ease",
          }}
        >
          {stat.prefix}
          {count}
          {stat.suffix}
        </div>
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
            marginTop: "10px",
          }}
        >
          {stat.label}
        </div>
      </div>

      {/* Right — context */}
      <div
        style={{
          borderLeft: `1px solid ${hov ? "rgba(249,80,6,0.25)" : "rgba(255,255,255,0.06)"}`,
          paddingLeft: "clamp(24px, 3vw, 48px)",
          transition: "border-color 0.35s ease",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(14px, 1.5vw, 19px)",
            fontWeight: 300,
            color: hov ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.32)",
            lineHeight: 1.75,
            margin: 0,
            letterSpacing: "0.01em",
            transition: "color 0.35s ease",
            fontStyle: "italic",
          }}
        >
          {stat.context}
        </p>
      </div>
    </div>
  );
}
