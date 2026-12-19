"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export interface ScrollProgressProps {
  /** Position the 2px hairline at the top viewport edge or along the header's bottom rule. */
  placement?: "top" | "header-bottom";
}

/** Editorial 2px scroll progress indicator using GPU-composited scaleX with zero layout shift. */
export default function ScrollProgress({ placement = "top" }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: placement === "header-bottom" ? "calc(var(--header-height) - 2px)" : 0,
        left: 0,
        right: 0,
        height: 2,
        overflow: "hidden",
        zIndex: 105,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(90deg, var(--teal-900) 0%, var(--teal-800) 65%, var(--green-500) 100%)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
