"use client";

import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  {
    year: "2017",
    event:
      "Founded in Lagos with a team of three and a single conviction: African brands deserve world-class creative.",
  },
  {
    year: "2019",
    event:
      "Expanded to a full-service agency. First major real estate campaign generates ₦50M in client revenue.",
  },
  {
    year: "2021",
    event:
      "Launched digital marketing division. Client portfolio grows to 80+ brands across Nigeria.",
  },
  {
    year: "2023",
    event:
      "Video production studio launched. Crossed 150+ brands served and ₦1B in client revenue generated.",
  },
  {
    year: "2025",
    event:
      "Today. 200+ brands. Six disciplines. One relentless standard of excellence.",
  },
];

export default function AboutStory() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(4);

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
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* ── Top — label + headline ── */}
        <div style={{ marginBottom: "clamp(60px, 8vw, 100px)" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "32px",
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
              Our Story
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(40px, 6vw, 100px)",
              alignItems: "start",
            }}
            className="story-top-grid"
          >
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
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 200,
                  color: "rgba(255,255,255,0.45)",
                  ...anim(0.2),
                }}
              >
                Born From a Belief
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 900,
                  color: "#fff",
                  ...anim(0.3),
                }}
              >
                That African Brands
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 900,
                  color: "var(--color-orange)",
                  ...anim(0.4),
                }}
              >
                Deserve the Best.
              </span>
            </h2>

            <div style={{ ...anim(0.35) }}>
              {/* Pull quote */}
              <div
                style={{
                  borderLeft: "2px solid var(--color-orange)",
                  paddingLeft: "clamp(20px, 2.5vw, 36px)",
                  marginBottom: "36px",
                }}
              >
                <blockquote
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(18px, 2.2vw, 28px)",
                    fontWeight: 300,
                    fontStyle: "italic",
                    color: "rgba(255,255,255,0.6)",
                    lineHeight: 1.5,
                    letterSpacing: "-0.01em",
                    margin: "0 0 16px",
                  }}
                >
                  &ldquo;We started as three people with a laptop and a vision.
                  The vision hasn&apos;t changed — only our capacity to execute
                  it.&rdquo;
                </blockquote>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "24px",
                      height: "1px",
                      background: "var(--color-orange)",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.25)",
                    }}
                  >
                    Founder, InspireMe Media Networks
                  </span>
                </div>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(13px, 1.2vw, 15px)",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.32)",
                  lineHeight: 1.85,
                  margin: 0,
                  letterSpacing: "0.01em",
                }}
              >
                InspireMe Media Networks was founded on a conviction that
                Nigerian businesses — regardless of size or sector — deserve the
                same quality of creative strategy that the world&apos;s most
                iconic brands receive. That conviction drives every project we
                take on.
              </p>
            </div>
          </div>
        </div>

        {/* ── Milestone timeline ── */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "clamp(48px, 6vw, 80px)",
            ...anim(0.45),
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              marginBottom: "36px",
            }}
          >
            Our Journey
          </div>

          {/* Timeline nav — years */}
          <div
            style={{
              display: "flex",
              gap: "0",
              marginBottom: "48px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              overflow: "auto",
            }}
          >
            {MILESTONES.map((m, i) => (
              <button
                key={m.year}
                onClick={() => setActiveMilestone(i)}
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(20px, 3vw, 32px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color:
                    i === activeMilestone
                      ? "var(--color-orange)"
                      : "rgba(255,255,255,0.12)",
                  background: "none",
                  border: "none",
                  padding: "clamp(16px, 2vw, 24px) clamp(20px, 3vw, 40px)",
                  cursor: "pointer",
                  borderBottom: `2px solid ${i === activeMilestone ? "var(--color-orange)" : "transparent"}`,
                  transition: "color 0.3s ease, border-color 0.3s ease",
                  whiteSpace: "nowrap",
                  position: "relative",
                  top: "1px",
                }}
              >
                {m.year}
              </button>
            ))}
          </div>

          {/* Active milestone detail */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "120px 1fr",
              gap: "clamp(24px, 4vw, 60px)",
              alignItems: "start",
            }}
            className="milestone-grid"
          >
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(52px, 7vw, 96px)",
                fontWeight: 900,
                color: "rgba(249,80,6,0.15)",
                letterSpacing: "-0.05em",
                lineHeight: 1,
              }}
            >
              {MILESTONES[activeMilestone].year}
            </div>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(16px, 1.8vw, 22px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.75,
                margin: 0,
                letterSpacing: "0.01em",
                paddingTop: "8px",
              }}
            >
              {MILESTONES[activeMilestone].event}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .story-top-grid    { grid-template-columns: 1fr !important; }
          .milestone-grid    { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
