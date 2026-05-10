"use client";

import { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId;
    let mounted = true;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };

    const onMouseMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Fewer nodes — each connection more deliberate and bold
    const NODE_COUNT = 28;
    const CONNECT_DIST = 280;
    const MOUSE_DIST = 180;

    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 4 + Math.random() * 4,
      pulse: Math.random() * Math.PI * 2,
      anchor: i < 6,
    }));

    let t = 0;

    const draw = () => {
      if (!mounted) return;
      animId = requestAnimationFrame(draw);
      t += 0.007;

      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // Move
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        if (n.x < -80) n.x = W + 80;
        if (n.x > W + 80) n.x = -80;
        if (n.y < -80) n.y = H + 80;
        if (n.y > H + 80) n.y = -80;
      });

      // ── CONNECTIONS — thick, bold, always visible ──
      let edgeCounter = 0;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d > CONNECT_DIST) continue;
          edgeCounter++;

          const strength = 1 - d / CONNECT_DIST; // 1 = very close, 0 = at limit

          // Mouse proximity
          const t2 = Math.max(
            0,
            Math.min(
              1,
              ((mouse.x - a.x) * dx + (mouse.y - a.y) * dy) / (d * d || 1),
            ),
          );
          const cx = a.x + t2 * dx;
          const cy = a.y + t2 * dy;
          const mDist = Math.sqrt((mouse.x - cx) ** 2 + (mouse.y - cy) ** 2);
          const boost = mDist < MOUSE_DIST ? 1 - mDist / MOUSE_DIST : 0;

          const isOrange = boost > 0.05;

          // ── BOLD line — minimum 1px, up to 3px ──
          const lw = isOrange
            ? 1.5 + strength * 3.5 + boost * 2
            : 1.0 + strength * 2.5;
          const alpha = isOrange
            ? 0.55 + strength * 0.4 + boost * 0.4
            : 0.35 + strength * 0.55; // always 0.35–0.9

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = isOrange
            ? `rgba(249,80,6,${alpha})`
            : `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = lw;
          ctx.lineCap = "round";
          ctx.stroke();

          // Signal packet — travels along every 4th edge
          if (edgeCounter % 4 === 0) {
            const progress = (((t * 0.55 + edgeCounter * 0.41) % 1) + 1) % 1;
            const px = a.x + dx * progress;
            const py = a.y + dy * progress;

            // Outer glow
            const grd = ctx.createRadialGradient(px, py, 0, px, py, 10);
            grd.addColorStop(0, "rgba(249,80,6,0.9)");
            grd.addColorStop(0.3, "rgba(249,80,6,0.35)");
            grd.addColorStop(1, "rgba(249,80,6,0)");
            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();

            // Core
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255,210,140,1)";
            ctx.fill();
          }
        }
      }

      // ── NODES — large, glowing ──
      nodes.forEach((n) => {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const mDist = Math.sqrt(dx * dx + dy * dy);
        const mStr = mDist < MOUSE_DIST ? 1 - mDist / MOUSE_DIST : 0;

        const pulse = Math.sin(n.pulse) * 0.35 + 0.65;
        const radius = n.anchor
          ? 6 + pulse * 3 + mStr * 5
          : n.r * pulse + mStr * 4;

        const alpha = n.anchor
          ? 0.85 + pulse * 0.15
          : 0.6 + pulse * 0.25 + mStr * 0.2;

        const orange = mStr > 0.1 || n.anchor;

        // Large outer glow
        const glowR = radius * 5;
        const glowA = n.anchor ? 0.18 + pulse * 0.1 : mStr * 0.2;
        if (glowA > 0.02) {
          const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR);
          grd.addColorStop(
            0,
            n.anchor || orange
              ? `rgba(249,80,6,${glowA})`
              : `rgba(255,255,255,${glowA * 0.5})`,
          );
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath();
          ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        // Ring around anchor nodes
        if (n.anchor) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius + 4 + pulse * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(249,80,6,${0.3 + pulse * 0.2})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = n.anchor
          ? `rgba(249,80,6,${alpha})`
          : orange
            ? `rgba(249,80,6,${alpha})`
            : `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });

      // Mouse ring
      if (mouse.x > 0 && mouse.x < W && mouse.y > 0 && mouse.y < H) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, MOUSE_DIST, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(249,80,6,0.18)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 10]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Vignette
      const vg = ctx.createRadialGradient(
        W / 2,
        H / 2,
        H * 0.15,
        W / 2,
        H / 2,
        H * 0.95,
      );
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(0,0,0,0.78)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // Left fade into text
      const lf = ctx.createLinearGradient(0, 0, W * 0.4, 0);
      lf.addColorStop(0, "rgba(0,0,0,1)");
      lf.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lf;
      ctx.fillRect(0, 0, W * 0.4, H);
    };

    draw();

    return () => {
      mounted = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}
