"use client";

import { useRef, useCallback } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

interface InteractiveGradientProps {
  color1?: string;
  color2?: string;
  color3?: string;
  loopDuration?: number;
  orbitRadius?: number;
  followStrength?: number;
  blur?: number;
  brightness?: number;
  className?: string;
}

export default function InteractiveGradient({
  color1 = "rgba(255, 255, 0, 0.35)",
  color2 = "rgba(204, 204, 0, 0.25)",
  color3 = "rgba(255, 255, 80, 0.2)",
  loopDuration = 18,
  orbitRadius = 28,
  followStrength = 0.35,
  blur = 70,
  brightness = 1,
  className = "",
}: InteractiveGradientProps) {
  const el = useRef<HTMLDivElement>(null);
  // Animated state driven by GSAP; px/py = raw pointer %, phase = orbit angle.
  const state = useRef({ px: 50, py: 50, phase: 0 });
  const pointerTween = useRef<gsap.core.Tween | null>(null);

  const render = useCallback(() => {
    const node = el.current;
    if (!node) return;
    const { px, py, phase } = state.current;
    const x1 = 50 + (px - 50) * followStrength;
    const y1 = 50 + (py - 50) * followStrength;
    const x2 = 50 + Math.cos(phase) * orbitRadius;
    const y2 = 50 + Math.sin(phase) * orbitRadius;
    const x3 = 50 + Math.cos(phase + (2 * Math.PI) / 3) * orbitRadius;
    const y3 = 50 + Math.sin(phase + (2 * Math.PI) / 3) * orbitRadius;
    node.style.background = `radial-gradient(circle at ${x1}% ${y1}%, ${color1} 0%, transparent 60%), radial-gradient(circle at ${x2}% ${y2}%, ${color2} 0%, transparent 60%), radial-gradient(circle at ${x3}% ${y3}%, ${color3} 0%, transparent 60%)`;
  }, [color1, color2, color3, orbitRadius, followStrength]);

  useGSAP(
    () => {
      render();
      if (prefersReducedMotion()) return;
      // Continuous orbit loop.
      gsap.to(state.current, {
        phase: Math.PI * 2,
        duration: Math.max(0.1, loopDuration),
        ease: "none",
        repeat: -1,
        onUpdate: render,
      });
    },
    { scope: el, dependencies: [loopDuration] }
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      pointerTween.current?.kill();
      pointerTween.current = gsap.to(state.current, {
        px: x,
        py: y,
        duration: 0.5,
        ease: "power2.out",
        onUpdate: render,
      });
    },
    [render]
  );

  const onPointerLeave = useCallback(() => {
    pointerTween.current?.kill();
    pointerTween.current = gsap.to(state.current, {
      px: 50,
      py: 50,
      duration: 0.35,
      ease: "power2.out",
      onUpdate: render,
    });
  }, [render]);

  return (
    <div
      ref={el}
      className={`absolute inset-0 pointer-events-auto cursor-auto ${className}`}
      style={{ filter: `blur(${blur}px) brightness(${brightness})`, willChange: "background" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    />
  );
}
