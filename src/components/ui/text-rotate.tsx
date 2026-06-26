"use client";
import {
  AnimatePresence,
  motion,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/**
 * Rotating headline word. The active word is split into characters that spring
 * in with a stagger and exit upward; words auto-advance on an interval.
 * Adapted from danielpetho's open-source TextRotate (MIT). framer-motion only.
 *
 * Accessibility: animated nodes are aria-hidden; render the real phrase in an
 * sr-only element at the call site. Honors prefers-reduced-motion (static word).
 */
type StaggerFrom = "first" | "last" | "center";

interface TextRotateProps {
  texts: string[];
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: StaggerFrom;
  transition?: Transition;
  initial?: TargetAndTransition;
  animate?: TargetAndTransition;
  exit?: TargetAndTransition;
  /** wrapper around the whole rotating word */
  mainClassName?: string;
  /** wrapper around each character (the overflow-hidden mask) */
  splitLevelClassName?: string;
}

// ponytail: cast to any — framer-motion's animation prop union blows up into
// TS2590 ("union too complex to represent") when these props are typed precisely.
const MotionSpan = motion.span as any;

export default function TextRotate({
  texts,
  rotationInterval = 2200,
  staggerDuration = 0.025,
  staggerFrom = "last",
  transition = { type: "spring", damping: 30, stiffness: 400 },
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  mainClassName = "",
  splitLevelClassName = "",
}: TextRotateProps) {
  const [index, setIndex] = useState(0);
  const reducedRef = useRef(false);

  const chars = useMemo(() => Array.from(texts[index] ?? ""), [texts, index]);

  const getDelay = useCallback(
    (i: number) => {
      const total = chars.length;
      if (staggerFrom === "first") return i * staggerDuration;
      if (staggerFrom === "last") return (total - 1 - i) * staggerDuration;
      const mid = Math.floor(total / 2);
      return Math.abs(mid - i) * staggerDuration;
    },
    [chars.length, staggerFrom, staggerDuration]
  );

  useEffect(() => {
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedRef.current || texts.length <= 1) return;
    const id = setInterval(
      () => setIndex((p) => (p + 1) % texts.length),
      rotationInterval
    );
    return () => clearInterval(id);
  }, [texts.length, rotationInterval]);

  return (
    <span
      className={`relative inline-flex whitespace-nowrap ${mainClassName}`}
      aria-hidden="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <MotionSpan key={index} className="inline-flex" layout>
          {chars.map((char, i) => (
            <span
              key={i}
              className={`inline-flex overflow-hidden ${splitLevelClassName}`}
            >
              <MotionSpan
                className="inline-block"
                initial={initial}
                animate={animate}
                exit={exit}
                transition={{ ...transition, delay: getDelay(i) }}
              >
                {char === " " ? " " : char}
              </MotionSpan>
            </span>
          ))}
        </MotionSpan>
      </AnimatePresence>
    </span>
  );
}
