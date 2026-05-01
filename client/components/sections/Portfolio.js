"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PROJECTS = [
  {
    num: "01",
    client: "GrayGold Realty",
    title: "Luxury Real Estate Platform",
    tags: ["Branding", "Web Development"],
    result: "340% increase in qualified leads in 90 days",
    year: "2024",
    span: "full", // full-width
    height: "70vh",
    palette: ["#1a0a00", "#f95006", "#ff3300"],
  },
  {
    num: "02",
    client: "Alaafin Imperial Court",
    title: "Smart City Brand Identity",
    tags: ["Branding", "Print"],
    result: "₦120M in property enquiries post-launch",
    year: "2024",
    span: "half",
    height: "55vh",
    palette: ["#0a0a12", "#f95006", "#4400cc"],
  },
  {
    num: "03",
    client: "Estate Syndicates",
    title: "Investment Web Application",
    tags: ["Web Dev", "SEO"],
    result: "Top 3 Google ranking in 60 days",
    year: "2023",
    span: "half",
    height: "55vh",
    palette: ["#001a0a", "#f95006", "#00cc44"],
  },
  {
    num: "04",
    client: "Gabvic Homes",
    title: "Campaign & Video Production",
    tags: ["Video", "Digital Marketing"],
    result: "2.4M organic reach in 30 days",
    year: "2024",
    span: "full",
    height: "50vh",
    palette: ["#0a000a", "#f95006", "#cc0088"],
  },
];

export default function Portfolio() {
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
      { threshold: 0.06 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Split into rows: [full], [half, half], [full]
  const fullProjects = PROJECTS.filter((p) => p.span === "full");
  const halfProjects = PROJECTS.filter((p) => p.span === "half");

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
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
              Our Work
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
              Projects That Prove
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
              What Words{" "}
              <span style={{ color: "var(--color-orange)" }}>Can&apos;t.</span>
            </span>
          </h2>
        </div>

        <Link
          href="/portfolio"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            textDecoration: "none",
            paddingBottom: "10px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            opacity: visible ? 1 : 0,
            transition:
              "opacity 1s ease 0.5s, color 0.3s ease, border-color 0.3s ease, gap 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderBottomColor = "var(--color-orange)";
            e.currentTarget.style.gap = "20px";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.35)";
            e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.gap = "12px";
          }}
        >
          View All Work
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* ── Grid ── */}
      <div>
        {/* Row 1 — first full-width project */}
        <ProjectCard project={PROJECTS[0]} visible={visible} delay={0.1} />

        {/* Row 2 — two halves */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
          className="portfolio-halves"
        >
          <ProjectCard
            project={PROJECTS[1]}
            visible={visible}
            delay={0.15}
            borderRight
          />
          <ProjectCard project={PROJECTS[2]} visible={visible} delay={0.22} />
        </div>

        {/* Row 3 — second full-width project */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <ProjectCard project={PROJECTS[3]} visible={visible} delay={0.1} />
        </div>
      </div>

      {/* ── Bottom CTA strip ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "clamp(40px, 5vw, 64px) clamp(24px, 5vw, 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(14px, 1.5vw, 18px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "-0.01em",
          }}
        >
          200+ brands transformed.
        </span>
        <Link
          href="/portfolio"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            textDecoration: "none",
            padding: "14px 32px",
            background: "transparent",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "2px",
            transition:
              "border-color 0.3s ease, background 0.3s ease, color 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--color-orange)";
            e.currentTarget.style.background = "rgba(249,80,6,0.06)";
            e.currentTarget.style.color = "var(--color-orange)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#fff";
          }}
        >
          See Full Portfolio →
        </Link>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .portfolio-halves { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

// ── Single project card ──
function ProjectCard({ project, visible, delay, borderRight }) {
  const [hov, setHov] = useState(false);
  const canvasRef = useRef(null);

  // Draw procedural background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = (canvas.width = canvas.offsetWidth || 800);
    const H = (canvas.height = canvas.offsetHeight || 500);
    const [bg, c1, c2] = project.palette;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Large gradient blob 1
    const g1 = ctx.createRadialGradient(
      W * 0.25,
      H * 0.4,
      0,
      W * 0.25,
      H * 0.4,
      W * 0.5,
    );
    g1.addColorStop(0, c1 + "22");
    g1.addColorStop(1, "transparent");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    // Gradient blob 2
    const g2 = ctx.createRadialGradient(
      W * 0.78,
      H * 0.65,
      0,
      W * 0.78,
      H * 0.65,
      W * 0.4,
    );
    g2.addColorStop(0, c2 + "18");
    g2.addColorStop(1, "transparent");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Subtle grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    const GRID = 60;
    for (let x = 0; x < W; x += GRID) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += GRID) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Diagonal accent lines
    ctx.strokeStyle = c1 + "12";
    ctx.lineWidth = 1;
    for (let i = -H; i < W + H; i += 80) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }

    // Large number watermark
    ctx.font = `900 ${Math.min(W, H) * 0.55}px Montserrat, sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.02)";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(project.num, W * 0.62, H * 0.52);
  }, [project]);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: "relative",
        height: project.height,
        overflow: "hidden",
        borderRight: borderRight ? "1px solid rgba(255,255,255,0.05)" : "none",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {/* Procedural canvas background */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: hov ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Always-visible top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          padding: "clamp(20px, 3vw, 32px) clamp(20px, 3.5vw, 40px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        {/* Project number */}
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          {project.num}
        </span>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "9px",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                background: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(8px)",
                padding: "5px 12px",
                borderRadius: "2px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay — slides up from bottom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.15) 100%)",
          zIndex: 3,
          opacity: hov ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Bottom content — always visible but enhanced on hover */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(24px, 3.5vw, 44px) clamp(20px, 3.5vw, 40px)",
          zIndex: 4,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
        }}
      >
        {/* Client */}
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--color-orange)",
            marginBottom: "10px",
            opacity: hov ? 1 : 0.7,
            transform: hov ? "translateY(0)" : "translateY(6px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {project.client}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(20px, 3vw, 38px)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            margin: "0 0 16px",
            transform: hov ? "translateY(0)" : "translateY(8px)",
            transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {project.title}
        </h3>

        {/* Result metric — only visible on hover */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            opacity: hov ? 1 : 0,
            transform: hov ? "translateY(0)" : "translateY(12px)",
            transition:
              "opacity 0.4s ease 0.05s, transform 0.5s cubic-bezier(0.16,1,0.3,1) 0.05s",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "1px",
              background: "var(--color-orange)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(12px, 1.1vw, 14px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.55)",
              letterSpacing: "0.01em",
            }}
          >
            {project.result}
          </span>
        </div>

        {/* View project link — only visible on hover */}
        <div
          style={{
            marginTop: "24px",
            opacity: hov ? 1 : 0,
            transform: hov ? "translateY(0)" : "translateY(10px)",
            transition:
              "opacity 0.4s ease 0.1s, transform 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          <Link
            href={`/portfolio/${project.num}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
              padding: "10px 20px",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "2px",
              transition: "border-color 0.25s ease, background 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-orange)";
              e.currentTarget.style.background = "rgba(249,80,6,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            View Project
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
