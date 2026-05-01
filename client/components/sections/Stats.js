"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 200, suffix: "+", label: "Brands Transformed", prefix: "" },
  { value: 8, suffix: "+", label: "Years of Excellence", prefix: "" },
  { value: 50, suffix: "+", label: "Industries Served", prefix: "" },
  { value: 98, suffix: "%", label: "Client Retention Rate", prefix: "" },
  { value: 2, suffix: "B+", label: "Revenue Generated", prefix: "₦" },
];

export default function Stats() {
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
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--color-orange)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background watermark text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(80px, 18vw, 260px)",
          fontWeight: 900,
          color: "rgba(0,0,0,0.06)",
          letterSpacing: "-0.06em",
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        NUMBERS
      </div>

      {/* Stats grid */}
      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          position: "relative",
          zIndex: 1,
        }}
        className="stats-grid"
      >
        {STATS.map((stat, i) => (
          <StatItem
            key={stat.label}
            stat={stat}
            index={i}
            visible={visible}
            last={i === STATS.length - 1}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}

function StatItem({ stat, index, visible, last }) {
  const [count, setCount] = useState(0);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (!visible || triggered) return;
    Promise.resolve().then(() => setTriggered(true));

    const delay = index * 120;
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
      style={{
        padding: "clamp(44px, 6vw, 72px) clamp(24px, 3vw, 44px)",
        borderRight: last ? "none" : "1px solid rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "10px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ease ${index * 0.1}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
      }}
    >
      {/* Number */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(40px, 5.5vw, 72px)",
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        {stat.prefix}
        {count}
        {stat.suffix}
      </div>

      {/* Divider */}
      <div
        style={{
          width: visible ? "28px" : "0px",
          height: "1px",
          background: "rgba(255,255,255,0.4)",
          transition: `width 0.6s ease ${index * 0.1 + 0.4}s`,
        }}
      />

      {/* Label */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(10px, 1vw, 12px)",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.65)",
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}
