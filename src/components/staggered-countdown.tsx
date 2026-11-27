"use client";
import { useState, useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

interface StaggeredCountdownProps {
  targetNumber: string;
  duration?: number;
  color?: string;
  prefix?: string;
  suffix?: string;
  prefixColor?: string;
  suffixColor?: string;
  easing?: "linear" | "easeIn" | "easeOut" | "easeInOut" | "circIn" | "circOut" | "circInOut" | "backIn" | "backOut" | "backInOut";
  spacing?: number;
  direction?: "up" | "down";
  className?: string;
  fontSize?: string;
  fontFamily?: string;
}

// Map the legacy framer easing names to GSAP eases.
const EASE_MAP: Record<string, string> = {
  linear: "none",
  easeIn: "power1.in",
  easeOut: "power1.out",
  easeInOut: "power1.inOut",
  circIn: "circ.in",
  circOut: "circ.out",
  circInOut: "circ.inOut",
  backIn: "back.in",
  backOut: "back.out",
  backInOut: "back.inOut",
};

export default function StaggeredCountdown({
  targetNumber = "1234",
  duration = 2,
  color = "rgb(var(--brand))",
  prefix = "",
  suffix = "",
  prefixColor,
  suffixColor,
  easing = "easeInOut",
  spacing = 0,
  direction = "up",
  className = "",
  fontSize = "48px",
  fontFamily = "var(--font-display), system-ui, sans-serif",
}: StaggeredCountdownProps) {
  const targetString = (targetNumber ?? "").toString();
  const targetChars = targetString.split("");

  const digitIndices: number[] = [];
  let digitCounter = 0;
  for (const ch of targetChars) {
    if (ch >= "0" && ch <= "9") {
      digitIndices.push(digitCounter);
      digitCounter += 1;
    } else {
      digitIndices.push(-1);
    }
  }
  const digitCount = digitCounter;

  const [animatedDigits, setAnimatedDigits] = useState<number[]>(
    Array(digitCount).fill(0)
  );

  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      const finalDigits = targetChars
        .map((c, i) => (digitIndices[i] === -1 ? null : parseInt(c, 10)))
        .filter((v): v is number => v !== null);

      if (prefersReducedMotion()) {
        setAnimatedDigits(finalDigits);
        return;
      }

      const ease = EASE_MAP[easing] ?? "power1.inOut";

      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          finalDigits.forEach((target, digitIndex) => {
            const proxy = { v: 0 };
            gsap.to(proxy, {
              v: target,
              duration: duration * 0.8,
              delay: digitIndex * 0.1,
              ease,
              onUpdate: () => {
                setAnimatedDigits((prev) => {
                  const next = [...prev];
                  next[digitIndex] = Math.max(0, Math.min(9, proxy.v));
                  return next;
                });
              },
            });
          });
        },
      });
    },
    { scope: ref }
  );

  const fontStyle: React.CSSProperties = {
    fontFamily,
    fontSize,
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1.4,
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ display: "inline-flex", alignItems: "baseline", justifyContent: "center", color }}
    >
      {prefix && <span style={{ ...fontStyle, color: prefixColor || color }}>{prefix}</span>}

      <div style={{ display: "inline-flex", alignItems: "center", gap: `${spacing}px` }}>
        {targetChars.map((ch, charIndex) => {
          const digitIndex = digitIndices[charIndex];

          if (digitIndex === -1) {
            return (
              <span key={charIndex} style={{ ...fontStyle, color, textAlign: "center" }}>
                {ch}
              </span>
            );
          }

          const animatedValue = animatedDigits[digitIndex] ?? 0;
          const currentDigit = Math.floor(animatedValue);
          const progress = animatedValue - currentDigit;
          const nextDigit = currentDigit + 1;

          return (
            <div key={charIndex} style={{ position: "relative", overflow: "hidden", ...fontStyle }}>
              <span style={{ visibility: "hidden" }}>0</span>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  ...fontStyle,
                  color,
                  transform:
                    direction === "up"
                      ? `translateY(${progress * -100}%)`
                      : `translateY(${progress * 100}%)`,
                }}
              >
                {currentDigit}
              </div>
              {progress > 0 && nextDigit <= 9 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ...fontStyle,
                    color,
                    transform:
                      direction === "up"
                        ? `translateY(${(1 - progress) * 100}%)`
                        : `translateY(${(1 - progress) * -100}%)`,
                  }}
                >
                  {nextDigit}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {suffix && <span style={{ ...fontStyle, color: suffixColor || color }}>{suffix}</span>}
    </div>
  );
}
