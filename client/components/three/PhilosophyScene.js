"use client";

import { useEffect, useRef } from "react";

export default function PhilosophyScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId;
    let mounted = true;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    // ── Resize ──
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = (e.clientY - r.top) / r.height;
    };
    window.addEventListener("mousemove", onMouseMove);

    const ctx = canvas.getContext("2d");

    // ── Wave grid — stores height field ──
    let t = 0;

    // Smooth noise via summed sines
    const wave = (x, y, time) => {
      const s1 =
        Math.sin(x * 2.1 + time * 0.55) * Math.cos(y * 1.7 - time * 0.4);
      const s2 = Math.sin(x * 3.8 - time * 0.3 + y * 2.2) * 0.5;
      const s3 = Math.cos(x * 1.2 + y * 3.1 + time * 0.65) * 0.35;
      const s4 = Math.sin((x + y) * 2.5 - time * 0.45) * 0.25;
      const mx = Math.sin(mouse.x * Math.PI * 3 - x * 2.0 + time * 0.2) * 0.3;
      const my = Math.cos(mouse.y * Math.PI * 3 - y * 2.0 + time * 0.2) * 0.3;
      return (s1 + s2 + s3 + s4 + mx + my) * 0.38;
    };

    const draw = () => {
      if (!mounted) return;
      animId = requestAnimationFrame(draw);
      t += 0.008;

      mouse.x += (mouse.tx - mouse.x) * 0.035;
      mouse.y += (mouse.ty - mouse.y) * 0.035;

      const W = canvas.width;
      const H = canvas.height;

      // Black base
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);

      // ── CAUSTIC MESH — draw triangulated surface ──
      const COLS = 48;
      const ROWS = 32;
      const cw = W / COLS;
      const ch = H / ROWS;

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const nx = col / COLS;
          const ny = row / ROWS;

          // Height at this point and neighbors
          const h00 = wave(nx * 4, ny * 4, t);
          const h10 = wave((nx + 1 / COLS) * 4, ny * 4, t);
          const h01 = wave(nx * 4, (ny + 1 / ROWS) * 4, t);

          // Normal-ish approximation for reflection
          const dx = h10 - h00;
          const dy = h01 - h00;
          const refl = dx * 0.5 + dy * 0.5;

          // Brightness — peaks = bright orange/gold, troughs = near black
          const bright = (h00 + 1) * 0.5; // 0 to 1
          const specular = Math.max(0, refl) * 2.5;

          const r = Math.round(Math.min(255, bright * 160 + specular * 249));
          const g = Math.round(Math.min(255, bright * 40 + specular * 80));
          const b = Math.round(Math.min(255, bright * 4 + specular * 6));
          const a = bright * 0.55 + specular * 0.4 + 0.05;

          const px = col * cw;
          const py = row * ch;

          // Draw quad as two triangles — slightly offset by height for parallax
          const ox = dx * 18;
          const oy = dy * 18;

          ctx.beginPath();
          ctx.moveTo(px + ox, py + oy);
          ctx.lineTo(px + cw + ox, py + oy);
          ctx.lineTo(px + ox, py + ch + oy);
          ctx.closePath();
          ctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(px + cw + ox, py + oy);
          ctx.lineTo(px + cw + ox, py + ch + oy);
          ctx.lineTo(px + ox, py + ch + oy);
          ctx.closePath();
          ctx.fill();
        }
      }

      // ── HIGHLIGHT STREAKS — long thin caustic lines ──
      const STREAKS = 12;
      for (let i = 0; i < STREAKS; i++) {
        const phase = (i / STREAKS) * Math.PI * 2;
        const sx = (Math.sin(phase * 1.3 + t * 0.18) * 0.5 + 0.5) * W;
        const sy = (Math.cos(phase * 0.9 + t * 0.12) * 0.5 + 0.5) * H;
        const len = 80 + Math.sin(t * 0.7 + phase) * 40;
        const angle = phase + t * 0.1;
        const bright = Math.abs(Math.sin(t * 0.6 + phase)) * 0.35;

        const x2 = sx + Math.cos(angle) * len;
        const y2 = sy + Math.sin(angle) * len;

        const sg = ctx.createLinearGradient(sx, sy, x2, y2);
        sg.addColorStop(0, `rgba(249,80,6,0)`);
        sg.addColorStop(0.4, `rgba(249,80,6,${bright})`);
        sg.addColorStop(1, `rgba(249,80,6,0)`);

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = sg;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // ── LARGE GLOW POOLS — ambient caustic light ──
      const POOLS = 5;
      for (let i = 0; i < POOLS; i++) {
        const phase = (i / POOLS) * Math.PI * 2 + 1;
        const px = (Math.sin(phase + t * 0.09) * 0.38 + 0.5) * W;
        const py = (Math.cos(phase * 1.3 + t * 0.07) * 0.35 + 0.5) * H;
        const rad = 80 + Math.sin(t * 0.4 + phase) * 30;
        const alpha = 0.06 + Math.abs(Math.sin(t * 0.5 + phase)) * 0.06;

        const pg = ctx.createRadialGradient(px, py, 0, px, py, rad);
        pg.addColorStop(0, `rgba(249,80,6,${alpha})`);
        pg.addColorStop(1, "rgba(249,80,6,0)");
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, W, H);
      }

      // ── MOUSE INTERACTION — bright ripple where mouse is ──
      const mx = mouse.x * W;
      const my = mouse.y * H;
      const mRad = 120;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mRad);
      mg.addColorStop(0, "rgba(249,100,20,0.18)");
      mg.addColorStop(0.35, "rgba(249,80,6,0.07)");
      mg.addColorStop(1, "rgba(249,80,6,0)");
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, W, H);

      // ── VIGNETTE ──
      const vg = ctx.createRadialGradient(
        W / 2,
        H / 2,
        H * 0.2,
        W / 2,
        H / 2,
        H * 0.85,
      );
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(0,0,0,0.82)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // ── TOP + BOTTOM solid fade for section blending ──
      const fadeH = H * 0.28;
      const ft = ctx.createLinearGradient(0, 0, 0, fadeH);
      ft.addColorStop(0, "rgba(0,0,0,1)");
      ft.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ft;
      ctx.fillRect(0, 0, W, fadeH);

      const fb = ctx.createLinearGradient(0, H, 0, H - fadeH);
      fb.addColorStop(0, "rgba(0,0,0,1)");
      fb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fb;
      ctx.fillRect(0, H - fadeH, W, fadeH);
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
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
