"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pingPos, setPingPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    // Detect hoverable elements
    const addHover = () => {
      document
        .querySelectorAll("a, button, [data-cursor-hover]")
        .forEach((el) => {
          el.addEventListener("mouseenter", () => setHovering(true));
          el.addEventListener("mouseleave", () => setHovering(false));
        });
    };

    // Lag animation for ring
    let frameCount = 0;
    const animate = () => {
      const lag = 0.1;
      ring.current.x += (mouse.current.x - ring.current.x) * lag;
      ring.current.y += (mouse.current.y - ring.current.y) * lag;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }

      // Update ping position state every 3 frames to avoid excessive re-renders
      frameCount++;
      if (frameCount % 3 === 0) {
        setPingPos({ x: ring.current.x, y: ring.current.y });
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    addHover();

    // Re-scan on DOM changes (for dynamic content)
    const observer = new MutationObserver(addHover);
    observer.observe(document.body, { childList: true, subtree: true });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Dot — instant follow */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: "var(--z-cursor)",
          pointerEvents: "none",
          width: clicking ? "8px" : hovering ? "6px" : "10px",
          height: clicking ? "8px" : hovering ? "6px" : "10px",
          background: "var(--color-orange)",
          borderRadius: "50%",
          opacity: visible ? 1 : 0,
          transition: "width 0.15s ease, height 0.15s ease, opacity 0.3s ease",
          willChange: "transform",
        }}
      />

      {/* Ring — lagged follow */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: "calc(var(--z-cursor) - 1)",
          pointerEvents: "none",
          width: hovering ? "52px" : clicking ? "28px" : "38px",
          height: hovering ? "52px" : clicking ? "28px" : "38px",
          border: `1.5px solid ${
            hovering ? "var(--color-orange)" : "rgba(249, 80, 6, 0.45)"
          }`,
          borderRadius: "50%",
          opacity: visible ? 1 : 0,
          transition:
            "width 0.35s var(--ease-out-expo), height 0.35s var(--ease-out-expo), border-color 0.25s ease, opacity 0.3s ease",
          willChange: "transform",
        }}
      />

      {/* Ping on hover — decorative outer ring */}
      {hovering && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: "calc(var(--z-cursor) - 2)",
            pointerEvents: "none",
            width: "52px",
            height: "52px",
            border: "1px solid var(--color-orange)",
            borderRadius: "50%",
            opacity: 0,
            transform: `translate(${pingPos.x}px, ${pingPos.y}px) translate(-50%, -50%)`,
            animation: "cursorPing 1s ease-out infinite",
          }}
        />
      )}
    </>
  );
}
