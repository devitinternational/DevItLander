"use client";
import { useEffect, useRef } from "react";

/**
 * Interactive dot-grid background. Dots are displaced away from the cursor
 * within an influence radius, with a soft falloff, and brighten near it.
 * Canvas 2D, no WebGL/three.js dependency. Honors prefers-reduced-motion.
 *
 * Colors default to the brand amber (#fcbd1c) on a transparent background so it
 * can sit over the hero's dark section.
 */
export default function DotGridBg({
  gap = 28,
  dotRadius = 1.4,
  color = "252, 189, 28", // #fcbd1c as "r, g, b"
  baseAlpha = 0.18,
  hoverAlpha = 0.9,
  influence = 140,
  push = 18,
  className = "",
}: {
  gap?: number;
  dotRadius?: number;
  color?: string;
  baseAlpha?: number;
  hoverAlpha?: number;
  influence?: number;
  push?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pointer in CSS pixels relative to the canvas; off-screen when idle.
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const inf2 = influence * influence;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          let px = x;
          let py = y;
          let alpha = baseAlpha;
          if (d2 < inf2) {
            const d = Math.sqrt(d2) || 1;
            const t = 1 - d / influence; // 1 at cursor → 0 at edge
            const force = t * t * push;
            px += (dx / d) * force;
            py += (dy / d) * force;
            alpha = baseAlpha + (hoverAlpha - baseAlpha) * t;
          }
          ctx.beginPath();
          ctx.fillStyle = `rgba(${color}, ${alpha})`;
          ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let raf = 0;
    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    if (reduced) {
      draw(); // static grid, no cursor reactivity
    } else {
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [gap, dotRadius, color, baseAlpha, hoverAlpha, influence, push]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
