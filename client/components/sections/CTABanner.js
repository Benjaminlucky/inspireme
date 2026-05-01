"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useModal } from "../../lib/ModalContext";

// ── Aurora canvas ──
function AuroraCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId,
      mounted = true;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ctx = canvas.getContext("2d");
    let t = 0;

    // Aurora blobs config
    const BLOBS = [
      {
        x: 0.18,
        y: 0.45,
        r: 0.55,
        speed: 0.008,
        phase: 0,
        cr: 249,
        cg: 80,
        cb: 6,
      },
      {
        x: 0.72,
        y: 0.55,
        r: 0.5,
        speed: 0.006,
        phase: 2.1,
        cr: 180,
        cg: 20,
        cb: 0,
      },
      {
        x: 0.5,
        y: 0.3,
        r: 0.4,
        speed: 0.01,
        phase: 4.2,
        cr: 249,
        cg: 80,
        cb: 6,
      },
      {
        x: 0.85,
        y: 0.25,
        r: 0.38,
        speed: 0.007,
        phase: 1.05,
        cr: 120,
        cg: 10,
        cb: 0,
      },
      {
        x: 0.1,
        y: 0.75,
        r: 0.35,
        speed: 0.009,
        phase: 3.14,
        cr: 249,
        cg: 60,
        cb: 0,
      },
    ];

    const draw = () => {
      if (!mounted) return;
      animId = requestAnimationFrame(draw);
      t += 0.004;

      const W = canvas.width;
      const H = canvas.height;

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);

      // Draw aurora blobs
      BLOBS.forEach((blob) => {
        const bx =
          (blob.x + Math.sin(t * blob.speed * 80 + blob.phase) * 0.12) * W;
        const by =
          (blob.y + Math.cos(t * blob.speed * 60 + blob.phase) * 0.1) * H;
        const br =
          blob.r *
          Math.min(W, H) *
          (0.85 + Math.sin(t * blob.speed * 40 + blob.phase) * 0.15);

        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        const a1 = 0.1 + Math.sin(t * blob.speed * 50 + blob.phase) * 0.04;
        const a2 = 0.04 + Math.sin(t * blob.speed * 30 + blob.phase) * 0.02;

        grad.addColorStop(0, `rgba(${blob.cr},${blob.cg},${blob.cb},${a1})`);
        grad.addColorStop(0.45, `rgba(${blob.cr},${blob.cg},${blob.cb},${a2})`);
        grad.addColorStop(1, `rgba(${blob.cr},${blob.cg},${blob.cb},0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      });

      // Subtle noise grain layer using small rects
      ctx.fillStyle = "rgba(249,80,6,0.008)";
      for (let i = 0; i < 30; i++) {
        const nx = Math.random() * W;
        const ny = Math.random() * H;
        const ns = Math.random() * 3 + 1;
        ctx.fillRect(nx, ny, ns, ns);
      }

      // Central focus glow
      const cx = W * 0.5;
      const cy = H * 0.5;
      const pulse = Math.sin(t * 3) * 0.015 + 0.045;
      const cg = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.min(W, H) * 0.5,
      );
      cg.addColorStop(0, `rgba(249,80,6,${pulse})`);
      cg.addColorStop(0.6, `rgba(249,80,6,${pulse * 0.3})`);
      cg.addColorStop(1, "rgba(249,80,6,0)");
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, W, H);

      // Heavy vignette — keeps edges very dark
      const vg = ctx.createRadialGradient(cx, cy, H * 0.15, cx, cy, H * 0.9);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(0,0,0,0.88)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    };

    draw();

    return () => {
      mounted = false;
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}

// ── Word-by-word animated headline ──
function AnimatedHeadline({ text, weight, color, delay, visible, size }) {
  const words = text.split(" ");
  return (
    <span style={{ display: "block" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            marginRight: "0.22em",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay + i * 0.07}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay + i * 0.07}s`,
            fontFamily: "var(--font-montserrat)",
            fontSize: size || "clamp(48px, 8vw, 120px)",
            fontWeight: weight || 900,
            color: color || "#fff",
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export default function CTABanner() {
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
      { threshold: 0.12 },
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
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        overflow: "hidden",
        background: "#000",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
      }}
    >
      {/* Aurora background */}
      <AuroraCanvas />

      {/* Top orange line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(249,80,6,0.4) 30%, rgba(249,80,6,0.4) 70%, transparent 100%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1000px",
          width: "100%",
        }}
      >
        {/* Section label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "14px",
            marginBottom: "clamp(44px, 6vw, 72px)",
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
            Start Today
          </span>
          <div
            style={{
              width: visible ? "32px" : "0px",
              height: "1px",
              background: "var(--color-orange)",
              transition: "width 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s",
            }}
          />
        </div>

        {/* Headline — word by word */}
        <h2
          style={{
            margin: "0 0 clamp(40px, 5vw, 64px)",
            padding: 0,
          }}
        >
          <AnimatedHeadline
            text="Ready to Build Something"
            weight={200}
            color="rgba(255,255,255,0.65)"
            size="clamp(40px, 7vw, 106px)"
            delay={0.2}
            visible={visible}
          />
          <AnimatedHeadline
            text="the World"
            weight={900}
            color="#ffffff"
            size="clamp(52px, 9vw, 130px)"
            delay={0.45}
            visible={visible}
          />
          <AnimatedHeadline
            text="Won't Forget?"
            weight={900}
            color="var(--color-orange)"
            size="clamp(52px, 9vw, 130px)"
            delay={0.6}
            visible={visible}
          />
        </h2>

        {/* Sub copy */}
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(14px, 1.4vw, 18px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.32)",
            lineHeight: 1.8,
            maxWidth: "460px",
            margin: "0 auto clamp(48px, 6vw, 72px)",
            letterSpacing: "0.01em",
            ...anim(0.85),
          }}
        >
          Your brand deserves more than average. Let&apos;s build something
          extraordinary — no commitment, no fluff.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "clamp(56px, 7vw, 88px)",
            ...anim(1.0),
          }}
        >
          <CTAButton onClick={openModal} primary>
            Schedule a Free Strategy Call
          </CTAButton>
          <CTAButton onClick={openModal}>Send Us a Brief</CTAButton>
        </div>

        {/* Contact info strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(16px, 3vw, 36px)",
            flexWrap: "wrap",
            ...anim(1.15),
          }}
        >
          {[
            {
              icon: "📧",
              text: "hello@inspirememedianetworks.com",
              href: "mailto:hello@inspirememedianetworks.com",
            },
            {
              icon: "📞",
              text: "+234 000 000 0000",
              href: "tel:+2340000000000",
            },
            { icon: "📍", text: "Lagos, Nigeria", href: null },
          ].map((item, i) => (
            <div
              key={item.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(16px, 3vw, 36px)",
              }}
            >
              {i > 0 && (
                <div
                  style={{
                    width: "3px",
                    height: "3px",
                    borderRadius: "50%",
                    background: "rgba(249,80,6,0.4)",
                    flexShrink: 0,
                  }}
                />
              )}
              <ContactItem item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom orange rule */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(249,80,6,0.3) 30%, rgba(249,80,6,0.3) 70%, transparent 100%)",
          zIndex: 1,
        }}
      />
    </section>
  );
}

function CTAButton({ onClick, primary, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "var(--font-montserrat)",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        textDecoration: "none",
        padding: "18px 40px",
        borderRadius: "2px",
        cursor: "none",
        border: "none",
        transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
        ...(primary
          ? {
              background: hov
                ? "var(--color-orange-soft)"
                : "var(--color-orange)",
              color: "#fff",
              transform: hov ? "translateY(-2px)" : "translateY(0)",
              boxShadow: hov ? "0 20px 60px rgba(249,80,6,0.45)" : "none",
            }
          : {
              background: "transparent",
              color: hov ? "#fff" : "rgba(255,255,255,0.35)",
              outline: `1px solid ${hov ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
              transform: hov ? "translateY(-2px)" : "translateY(0)",
            }),
      }}
    >
      {children}
      {primary && (
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          style={{
            transform: hov ? "translateX(3px)" : "translateX(0)",
            transition: "transform 0.3s ease",
          }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      )}
    </button>
  );
}

function ContactItem({ item }) {
  const [hov, setHov] = useState(false);

  const inner = (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontFamily: "var(--font-montserrat)",
        fontSize: "clamp(10px, 1vw, 12px)",
        fontWeight: 400,
        letterSpacing: "0.04em",
        color: item.href
          ? hov
            ? "#fff"
            : "rgba(255,255,255,0.28)"
          : "rgba(255,255,255,0.22)",
        transition: "color 0.25s ease",
      }}
    >
      <span style={{ fontSize: "13px", flexShrink: 0 }}>{item.icon}</span>
      {item.text}
    </span>
  );

  if (!item.href) return inner;

  return (
    <a
      href={item.href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ textDecoration: "none", cursor: "none" }}
    >
      {inner}
    </a>
  );
}
