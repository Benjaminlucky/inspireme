"use client";

import { useEffect, useRef, useState } from "react";

export default function ServiceFAQ({ faqs }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(0);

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

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        padding: "clamp(72px, 9vw, 120px) clamp(24px, 5vw, 80px)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          gap: "clamp(40px, 6vw, 100px)",
          alignItems: "start",
        }}
        className="faq-grid"
      >
        {/* Left — label + heading */}
        <div
          style={{ position: "sticky", top: "calc(var(--spacing-nav) + 32px)" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "24px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition:
                "opacity 1s ease 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
            }}
          >
            <div
              style={{
                width: visible ? "28px" : "0px",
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
              FAQ
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: "0 0 20px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(28px)",
              transition:
                "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
            }}
          >
            Common Questions
            <span style={{ color: "var(--color-orange)" }}>.</span>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(12px, 1.1vw, 14px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.28)",
              lineHeight: 1.8,
              margin: 0,
              letterSpacing: "0.01em",
              opacity: visible ? 1 : 0,
              transition: "opacity 1s ease 0.35s",
            }}
          >
            Can&apos;t find your answer here? Reach out directly — we respond
            within 24 hours.
          </p>
        </div>

        {/* Right — accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
              delay={0.1 + i * 0.06}
              visible={visible}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .faq-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FAQItem({ faq, isOpen, onToggle, delay, visible }) {
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (bodyRef.current) setHeight(bodyRef.current.scrollHeight);
  }, [faq]);

  return (
    <div
      onClick={onToggle}
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        cursor: "pointer",
        position: "relative",
        background: isOpen ? "rgba(249,80,6,0.03)" : "transparent",
        transition: "background 0.3s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `0.9s, 0.9s, 0.3s`,
        transitionTimingFunction:
          "cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease",
        transitionDelay: `${delay}s, ${delay}s, 0s`,
      }}
    >
      {/* Left accent */}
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
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Question row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          padding: "clamp(20px, 2.5vw, 28px) clamp(16px, 2vw, 24px)",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(14px, 1.4vw, 17px)",
            fontWeight: isOpen ? 700 : 500,
            color: isOpen ? "#fff" : "rgba(255,255,255,0.65)",
            letterSpacing: "-0.01em",
            lineHeight: 1.35,
            margin: 0,
            transition: "color 0.3s ease, font-weight 0.2s ease",
          }}
        >
          {faq.q}
        </h3>
        <div
          style={{
            width: "32px",
            height: "32px",
            flexShrink: 0,
            borderRadius: "50%",
            border: `1px solid ${isOpen ? "rgba(249,80,6,0.4)" : "rgba(255,255,255,0.1)"}`,
            background: isOpen ? "rgba(249,80,6,0.1)" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.3s ease",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? "var(--color-orange)" : "rgba(255,255,255,0.3)"}
            strokeWidth="2.5"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </div>
      </div>

      {/* Answer */}
      <div
        ref={bodyRef}
        style={{
          overflow: "hidden",
          maxHeight: isOpen ? `${height}px` : "0px",
          transition: "max-height 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(13px, 1.1vw, 15px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.85,
            margin: 0,
            letterSpacing: "0.01em",
            padding: "0 clamp(16px, 2vw, 24px) clamp(20px, 2.5vw, 28px)",
          }}
        >
          {faq.a}
        </p>
      </div>
    </div>
  );
}
