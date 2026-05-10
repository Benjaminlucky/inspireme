"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROJECTS, CATEGORIES } from "@/lib/portfolio-data";

export default function PortfolioGrid() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("all");
  const [filtered, setFiltered] = useState(PROJECTS);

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

  // Filter with animation
  const handleFilter = (cat) => {
    setActive(cat);
    setFiltered(
      cat === "all"
        ? PROJECTS
        : PROJECTS.filter(
            (p) =>
              p.category === cat ||
              p.tags.some((t) => t.toLowerCase().includes(cat)),
          ),
    );
  };

  return (
    <section ref={sectionRef} style={{ background: "var(--color-deep)" }}>
      {/* ── Filter bar ── */}
      <div
        style={{
          maxWidth: "var(--max-w-site)",
          margin: "0 auto",
          padding: "clamp(32px, 4vw, 52px) clamp(24px, 5vw, 80px)",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          flexWrap: "wrap",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s ease 0.1s",
        }}
      >
        {CATEGORIES.map((cat) => (
          <FilterBtn
            key={cat.id}
            cat={cat}
            active={active === cat.id}
            onClick={() => handleFilter(cat.id)}
          />
        ))}

        <span
          style={{
            marginLeft: "auto",
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          {filtered.length} project{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Project grid ── */}
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* Featured row — first two side by side */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: "2px",
            borderBottom: "2px solid rgba(255,255,255,0.04)",
          }}
          className="portfolio-row-1"
        >
          {filtered.slice(0, 2).map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              visible={visible}
              tall={i === 0}
            />
          ))}
        </div>

        {/* Second row — three equal */}
        {filtered.length > 2 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2px",
              borderBottom: "2px solid rgba(255,255,255,0.04)",
            }}
            className="portfolio-row-2"
          >
            {filtered.slice(2, 5).map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i + 2}
                visible={visible}
              />
            ))}
          </div>
        )}

        {/* Remaining — two equal */}
        {filtered.length > 5 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2px",
            }}
            className="portfolio-row-3"
          >
            {filtered.slice(5).map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i + 5}
                visible={visible}
              />
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div
            style={{
              padding: "clamp(80px, 10vw, 120px)",
              textAlign: "center",
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(14px, 1.4vw, 18px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.02em",
            }}
          >
            No projects in this category yet.
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .portfolio-row-1 { grid-template-columns: 1fr !important; }
          .portfolio-row-2 { grid-template-columns: 1fr 1fr !important; }
          .portfolio-row-3 { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 540px) {
          .portfolio-row-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

// ── Filter button ──
function FilterBtn({ cat, active, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "10px",
        fontWeight: active ? 700 : 500,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        padding: "10px 20px",
        borderRadius: "2px",
        border: `1px solid ${active ? "var(--color-orange)" : hov ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)"}`,
        background: active ? "rgba(249,80,6,0.1)" : "transparent",
        color: active
          ? "var(--color-orange)"
          : hov
            ? "rgba(255,255,255,0.7)"
            : "rgba(255,255,255,0.3)",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
    >
      {cat.label}
    </button>
  );
}

// ── Project card ──
function ProjectCard({ project, index, visible, tall }) {
  const [hov, setHov] = useState(false);
  const canvasRef = useRef(null);

  // Draw procedural background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth || 600;
    canvas.height = canvas.offsetHeight || 400;
    const W = canvas.width;
    const H = canvas.height;
    const [bg, c1, c2] = project.palette;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Gradient blobs
    const g1 = ctx.createRadialGradient(
      W * 0.3,
      H * 0.4,
      0,
      W * 0.3,
      H * 0.4,
      W * 0.55,
    );
    g1.addColorStop(0, c1 + "28");
    g1.addColorStop(1, "transparent");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(
      W * 0.75,
      H * 0.65,
      0,
      W * 0.75,
      H * 0.65,
      W * 0.45,
    );
    g2.addColorStop(0, c2 + "20");
    g2.addColorStop(1, "transparent");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Project number watermark
    ctx.font = `900 ${Math.min(W, H) * 0.5}px Montserrat, sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.025)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(project.num, W * 0.65, H * 0.52);
  }, [project]);

  const height = tall
    ? "clamp(400px, 55vh, 640px)"
    : "clamp(320px, 40vh, 480px)";

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "block",
        position: "relative",
        height,
        overflow: "hidden",
        textDecoration: "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${0.06 * index}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.06 * index}s`,
      }}
    >
      {/* Procedural canvas bg */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: hov ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Always-visible top info */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          padding: "clamp(20px, 2.5vw, 32px)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
          zIndex: 2,
        }}
      >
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
        <div
          style={{
            display: "flex",
            gap: "6px",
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
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                background: "rgba(0,0,0,0.45)",
                backdropFilter: "blur(8px)",
                padding: "5px 10px",
                borderRadius: "2px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.1) 100%)",
          zIndex: 3,
          opacity: hov ? 1 : 0,
          transition: "opacity 0.45s ease",
        }}
      />

      {/* Bottom info — always partially visible, fully on hover */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(24px, 3vw, 40px)",
          zIndex: 4,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
        }}
      >
        {/* Client */}
        <div
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--color-orange)",
            marginBottom: "8px",
            opacity: hov ? 1 : 0.7,
            transform: hov ? "translateY(0)" : "translateY(4px)",
            transition: "opacity 0.35s ease, transform 0.4s ease",
          }}
        >
          {project.client}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(18px, 2.5vw, 28px)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: "0 0 12px",
            transform: hov ? "translateY(0)" : "translateY(6px)",
            transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {project.title}
        </h3>

        {/* Result — only on hover */}
        <div
          style={{
            opacity: hov ? 1 : 0,
            transform: hov ? "translateY(0)" : "translateY(12px)",
            transition:
              "opacity 0.35s ease 0.05s, transform 0.45s cubic-bezier(0.16,1,0.3,1) 0.05s",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "1px",
                background: "var(--color-orange)",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(11px, 1vw, 13px)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.5)",
                letterSpacing: "0.01em",
              }}
            >
              {project.result}
            </span>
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
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "9px 18px",
              borderRadius: "2px",
              transition: "border-color 0.25s ease, background 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-orange)";
              e.currentTarget.style.background = "rgba(249,80,6,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            View Case Study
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
          </div>
        </div>
      </div>
    </Link>
  );
}
