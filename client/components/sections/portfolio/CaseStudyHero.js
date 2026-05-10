"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function CaseStudyHero({ project }) {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Draw rich procedural project visual
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = (canvas.width = canvas.offsetWidth);
    const H = (canvas.height = canvas.offsetHeight);
    const [bg, c1, c2] = project.palette;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Large gradient blobs
    [
      [0.2, 0.35, 0.6, c1, "30"],
      [0.75, 0.65, 0.45, c2, "22"],
      [0.5, 0.2, 0.35, c1, "15"],
    ].forEach(([rx, ry, rr, col, op]) => {
      const g = ctx.createRadialGradient(
        W * rx,
        H * ry,
        0,
        W * rx,
        H * ry,
        W * rr,
      );
      g.addColorStop(0, col + op);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    // Fine grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Diagonal accent lines
    ctx.strokeStyle = c1 + "10";
    ctx.lineWidth = 1.5;
    for (let i = -H; i < W + H; i += 100) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }

    // Large ghost number
    ctx.font = `900 ${Math.min(W, H) * 0.55}px Montserrat, sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(project.num, W * 0.6, H * 0.52);

    // Decorative corner elements
    ctx.strokeStyle = c1 + "40";
    ctx.lineWidth = 1.5;
    // Top-right bracket
    ctx.beginPath();
    ctx.moveTo(W - 60, 40);
    ctx.lineTo(W - 20, 40);
    ctx.lineTo(W - 20, 80);
    ctx.stroke();
    // Bottom-left bracket
    ctx.beginPath();
    ctx.moveTo(60, H - 40);
    ctx.lineTo(20, H - 40);
    ctx.lineTo(20, H - 80);
    ctx.stroke();
  }, [project]);

  const anim = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <>
      {/* ── Top breadcrumb nav ── */}
      <div
        style={{
          background: "#000",
          paddingTop: "var(--spacing-nav)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-w-site)",
            margin: "0 auto",
            padding: "clamp(16px, 2vw, 24px) clamp(24px, 5vw, 80px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link
              href="/portfolio"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--color-orange)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.25)";
              }}
            >
              ← Portfolio
            </Link>
            <span style={{ color: "rgba(255,255,255,0.1)" }}>|</span>
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-orange)",
              }}
            >
              {project.client}
            </span>
          </div>

          {/* Project counter */}
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            {project.num} of 06
          </span>
        </div>
      </div>

      {/* ── Hero — split layout ── */}
      <section
        style={{
          background: "#000",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "80vh",
          position: "relative",
          overflow: "hidden",
        }}
        className="case-hero-section"
      >
        {/* LEFT — Content ── */}
        <div
          style={{
            padding: "clamp(52px, 7vw, 90px) clamp(24px, 5vw, 80px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRight: "1px solid rgba(255,255,255,0.06)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Category tag */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "32px",
              ...anim(0.1),
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                  border: "1px solid rgba(249,80,6,0.3)",
                  padding: "5px 12px",
                  borderRadius: "2px",
                }}
              >
                {tag}
              </span>
            ))}
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "9px",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "5px 12px",
                borderRadius: "2px",
              }}
            >
              {project.year}
            </span>
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "9px",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "5px 12px",
                borderRadius: "2px",
              }}
            >
              {project.duration}
            </span>
          </div>

          {/* Client */}
          <div
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(249,80,6,0.55)",
              marginBottom: "16px",
              ...anim(0.18),
            }}
          >
            {project.client}
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-montserrat)",
              margin: "0 0 28px",
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "clamp(32px, 4.5vw, 64px)",
                fontWeight: 200,
                color: "rgba(255,255,255,0.45)",
                ...anim(0.25),
              }}
            >
              {project.title
                .split(" ")
                .slice(0, Math.ceil(project.title.split(" ").length / 2))
                .join(" ")}
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(32px, 4.5vw, 64px)",
                fontWeight: 900,
                color: "#fff",
                ...anim(0.35),
              }}
            >
              {project.title
                .split(" ")
                .slice(Math.ceil(project.title.split(" ").length / 2))
                .join(" ")}
            </span>
          </h1>

          {/* Headline quote */}
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.5vw, 18px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.65,
              margin: "0 0 40px",
              borderLeft: "2px solid var(--color-orange)",
              paddingLeft: "18px",
              ...anim(0.43),
            }}
          >
            &ldquo;{project.headline}&rdquo;
          </p>

          {/* Key result highlight */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              ...anim(0.52),
            }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--color-orange)",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(13px, 1.3vw, 16px)",
                fontWeight: 600,
                color: "rgba(255,255,255,0.65)",
                letterSpacing: "0.01em",
              }}
            >
              {project.result}
            </span>
          </div>
        </div>

        {/* RIGHT — Visual ── */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
            }}
          />
          {/* Left edge blend */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, #000 0%, transparent 30%)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />
        </div>
      </section>

      {/* ── Metrics strip ── */}
      <div
        style={{
          background: "var(--color-deep)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-w-site)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: `repeat(${project.metrics.length}, 1fr)`,
            gap: "2px",
            background: "rgba(255,255,255,0.04)",
          }}
          className="metrics-grid"
        >
          {project.metrics.map((m, i) => (
            <div
              key={m.label}
              style={{
                padding: "clamp(28px, 3.5vw, 44px) clamp(20px, 2.5vw, 36px)",
                background: "var(--color-deep)",
                textAlign: "center",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.9s ease ${0.1 + i * 0.1}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.1}s`,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(26px, 3.5vw, 48px)",
                  fontWeight: 900,
                  color: "var(--color-orange)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  marginBottom: "8px",
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .case-hero-section { grid-template-columns: 1fr !important; min-height: auto !important; }
          .case-hero-section > div:last-child { height: 280px; }
          .metrics-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </>
  );
}
