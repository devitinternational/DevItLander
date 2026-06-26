"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type StarLayerProps = React.ComponentProps<"div"> & {
  count: number;
  size: number;
  /** seconds for one full 2000px loop */
  duration: number;
  starColor: string;
};

const generateStars = (count: number, starColor: string) => {
  const shadows: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 4000) - 2000;
    const y = Math.floor(Math.random() * 4000) - 2000;
    shadows.push(`${x}px ${y}px ${starColor}`);
  }
  return shadows.join(", ");
};

const StarLayer = React.memo(
  ({
    count = 1000,
    size = 1,
    duration = 50,
    starColor = "#fff",
    className,
    ...props
  }: StarLayerProps) => {
    const [boxShadow, setBoxShadow] = React.useState<string>("");
    const layer = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      setBoxShadow(generateStars(count, starColor));
    }, [count, starColor]);

    useGSAP(
      () => {
        if (!layer.current || prefersReducedMotion()) return;
        gsap.fromTo(
          layer.current,
          { y: 0 },
          { y: -2000, duration, ease: "none", repeat: -1 }
        );
      },
      { scope: layer, dependencies: [boxShadow] }
    );

    // Avoid hydration mismatch — render nothing until stars are generated.
    if (!boxShadow) return null;

    return (
      <div
        ref={layer}
        data-slot="star-layer"
        className={cn(
          "absolute top-0 left-0 w-full h-[2000px] will-change-transform",
          className
        )}
        {...props}
      >
        <div
          className="absolute bg-transparent rounded-full"
          style={{ width: `${size}px`, height: `${size}px`, boxShadow }}
        />
        <div
          className="absolute bg-transparent rounded-full top-[2000px]"
          style={{ width: `${size}px`, height: `${size}px`, boxShadow }}
        />
      </div>
    );
  }
);

StarLayer.displayName = "StarLayer";

type StarsBackgroundProps = React.ComponentProps<"div"> & {
  speed?: number;
  starColor?: string;
};

export function StarsBackground({
  children,
  className,
  speed = 100,
  starColor = "rgba(255, 255, 255, 0.8)",
  ...props
}: StarsBackgroundProps) {
  const isMobile = useIsMobile();

  return (
    <div
      data-slot="stars-background"
      className={cn("relative size-full overflow-hidden", className)}
      {...props}
    >
      <div className="absolute inset-0 pointer-events-none">
        <StarLayer count={isMobile ? 500 : 800} size={1} duration={speed} starColor={starColor} />
        <StarLayer
          count={isMobile ? 200 : 300}
          size={1.5}
          duration={speed * 1.5}
          starColor={starColor}
        />
        <StarLayer
          count={isMobile ? 100 : 150}
          size={2}
          duration={speed * 2}
          starColor={starColor}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
