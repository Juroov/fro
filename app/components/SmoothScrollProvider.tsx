"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        syncTouch: false,
        anchors: { offset: -84 },
        prevent: (node) => Boolean(node.closest("dialog, .mobile-menu")),
      }}
    >
      {children}
    </ReactLenis>
  );
}
