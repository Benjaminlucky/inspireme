"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useModal } from "@/lib/ModalContext";

export default function CaseStudyBody({ project, next }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const { openModal } = useModal();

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
      { threshold: 0.04 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <div ref={sectionRef}>
      {/* ══ 1. CHALLENGE + SOLUTION ══ */}
      <section
        style={{
          background: "#000",
          padding: "clamp(64px, 8vw, 110px) clamp(24px, 5vw, 80px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-w-site)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 100px)",
          }}
          className="body-two-col"
        >
          <div style={{ ...anim(0.1) }}>
            <SectionLabel>The Challenge</SectionLabel>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(15px, 1.6vw, 20px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.85,
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {project.challenge}
            </p>
          </div>

          <div style={{ ...anim(0.2) }}>
            <SectionLabel>Our Approach</SectionLabel>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(15px, 1.6vw, 20px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.85,
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* ══ 2. PROCESS TIMELINE ══ */}
      <section
        style={{
          background: "var(--color-deep)",
          padding: "clamp(64px, 8vw, 110px) clamp(24px, 5vw, 80px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 64px)", ...anim(0.1) }}>
            <SectionLabel>How We Did It</SectionLabel>
            <h2
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              The Process<span style={{ color: "var(--color-orange)" }}>.</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${project.process.length}, 1fr)`,
              gap: "2px",
              background: "rgba(255,255,255,0.04)",
            }}
            className="process-timeline"
          >
            {project.process.map((phase, i) => (
              <div
                key={phase.phase}
                style={{
                  padding: "clamp(28px, 3.5vw, 44px) clamp(24px, 3vw, 36px)",
                  background: "var(--color-surface)",
                  position: "relative",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.9s ease ${0.1 + i * 0.1}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.1}s`,
                }}
              >
                {/* Phase number */}
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    color: "var(--color-orange)",
                    marginBottom: "16px",
                    opacity: 0.6,
                  }}
                >
                  0{i + 1}
                </div>
                {/* Phase name */}
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(16px, 1.8vw, 22px)",
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: "-0.02em",
                    lineHeight: 1.1,
                    marginBottom: "8px",
                  }}
                >
                  {phase.phase}
                </div>
                {/* Weeks */}
                <div
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.2)",
                    marginBottom: "16px",
                  }}
                >
                  Week{phase.weeks.includes("–") ? "s" : ""} {phase.weeks}
                </div>
                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "clamp(12px, 1vw, 14px)",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.32)",
                    lineHeight: 1.8,
                    margin: 0,
                    letterSpacing: "0.01em",
                  }}
                >
                  {phase.desc}
                </p>

                {/* Connector line on top */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: `linear-gradient(to right, var(--color-orange) ${(i / project.process.length) * 100}%, rgba(255,255,255,0.06) ${(i / project.process.length) * 100}%)`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. DELIVERABLES + RESULTS ══ */}
      <section
        style={{
          background: "#000",
          padding: "clamp(64px, 8vw, 110px) clamp(24px, 5vw, 80px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-w-site)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "clamp(40px, 6vw, 100px)",
          }}
          className="body-two-col"
        >
          {/* Deliverables */}
          <div style={{ ...anim(0.1) }}>
            <SectionLabel>What We Delivered</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {project.deliverables.map((d, i) => (
                <div
                  key={d}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "clamp(12px, 1.5vw, 16px) 0",
                    borderBottom:
                      i < project.deliverables.length - 1
                        ? "1px solid rgba(255,255,255,0.05)"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "rgba(249,80,6,0.08)",
                      border: "1px solid rgba(249,80,6,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-orange)"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "clamp(12px, 1.1vw, 14px)",
                      fontWeight: 400,
                      color: "rgba(255,255,255,0.55)",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {d}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div style={{ ...anim(0.2) }}>
            <SectionLabel>The Results</SectionLabel>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {project.results.map((r, i) => (
                <div
                  key={i}
                  style={{
                    padding: "clamp(16px, 2vw, 24px) clamp(18px, 2.5vw, 28px)",
                    background: "var(--color-surface)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderLeft: "3px solid var(--color-orange)",
                    borderRadius: "0 4px 4px 0",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateX(0)" : "translateX(-16px)",
                    transition: `opacity 0.9s ease ${0.2 + i * 0.1}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.1}s`,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "clamp(13px, 1.3vw, 16px)",
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.75)",
                      lineHeight: 1.55,
                      margin: 0,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {r}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. CLIENT QUOTE ══ */}
      <section
        style={{
          background: "var(--color-deep)",
          padding: "clamp(64px, 8vw, 110px) clamp(24px, 5vw, 80px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto", ...anim(0.1) }}>
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(80px, 10vw, 140px)",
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
          <blockquote
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(20px, 2.8vw, 36px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.45,
              letterSpacing: "-0.01em",
              margin: "0 0 32px",
            }}
          >
            {project.clientQuote}
          </blockquote>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "1px",
                background: "var(--color-orange)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              {project.clientName}
            </span>
            <div
              style={{
                width: "32px",
                height: "1px",
                background: "var(--color-orange)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ══ 5. CTA + NEXT PROJECT ══ */}
      <section
        style={{
          background: "#000",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
        className="body-two-col"
      >
        {/* CTA */}
        <div
          style={{
            padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)",
            borderRight: "1px solid rgba(255,255,255,0.06)",
            ...anim(0.1),
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--color-orange)",
              marginBottom: "20px",
              opacity: 0.7,
            }}
          >
            Ready to Begin?
          </div>
          <h3
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(24px, 3.5vw, 48px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              margin: "0 0 20px",
            }}
          >
            Let&apos;s Create Your Success Story.
          </h3>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(13px, 1.2vw, 15px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.3)",
              lineHeight: 1.8,
              margin: "0 0 36px",
              letterSpacing: "0.01em",
              maxWidth: "380px",
            }}
          >
            Every great result starts with a conversation. Tell us about your
            project and let&apos;s see what we can build together.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={openModal}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "15px 32px",
                background: "var(--color-orange)",
                color: "#fff",
                border: "none",
                borderRadius: "2px",
                cursor: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-orange-soft)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 40px rgba(249,80,6,0.4)";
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
            <Link
              href="/portfolio"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                padding: "15px 28px",
                background: "transparent",
                color: "rgba(255,255,255,0.3)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "2px",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "rgba(255,255,255,0.3)";
              }}
            >
              All Projects
            </Link>
          </div>
        </div>

        {/* Next project */}
        {next && (
          <Link
            href={`/portfolio/${next.slug}`}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)",
              textDecoration: "none",
              background: "var(--color-surface)",
              transition: "background 0.4s ease",
              position: "relative",
              overflow: "hidden",
              ...anim(0.2),
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(249,80,6,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-surface)";
            }}
          >
            {/* Ghost number */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-20px",
                right: "20px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "120px",
                fontWeight: 900,
                color: "rgba(249,80,6,0.04)",
                letterSpacing: "-0.05em",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
              }}
            >
              {next.num}
            </div>

            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.2)",
                marginBottom: "16px",
              }}
            >
              Next Project →
            </div>
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-orange)",
                marginBottom: "10px",
                opacity: 0.7,
              }}
            >
              {next.client}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(20px, 2.8vw, 36px)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                margin: "0 0 16px",
              }}
            >
              {next.title}
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginBottom: "20px",
              }}
            >
              {next.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "4px 10px",
                    borderRadius: "2px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              View Case Study
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        )}
      </section>

      <style>{`
        @media (max-width: 768px) {
          .body-two-col    { grid-template-columns: 1fr !important; }
          .process-timeline { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .process-timeline { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "20px",
      }}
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
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--color-orange)",
        }}
      >
        {children}
      </span>
    </div>
  );
}
