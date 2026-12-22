"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  figure: motion.figure,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  span: motion.span,
} as const;

export type ChoreographyTag = keyof typeof MOTION_TAGS;

export interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: ChoreographyTag;
  delay?: number;
  duration?: number;
  y?: number;
  amount?: "some" | "all" | number;
  id?: string;
}

/** Smooth, lightweight vertical reveal on scroll with instant fallback under prefers-reduced-motion. */
export function Reveal({
  children,
  className,
  style,
  as = "div",
  delay = 0,
  duration = 0.38,
  y = 10,
  amount = 0.05,
  id,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className} style={style}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_TAGS[as];
  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -24px 0px" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </MotionTag>
  );
}

export interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: Extract<ChoreographyTag, "div" | "ul" | "ol" | "section">;
  stagger?: number;
  delayChildren?: number;
  amount?: "some" | "all" | number;
  id?: string;
  "aria-label"?: string;
}

/** Coordinates crisp staggered entry for child StaggerItem elements on scroll into view. */
export function StaggerGroup({
  children,
  className,
  style,
  as = "div",
  stagger = 0.045,
  delayChildren = 0.02,
  amount = 0.05,
  id,
  "aria-label": ariaLabel,
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className} style={style} aria-label={ariaLabel}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_TAGS[as];
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      aria-label={ariaLabel}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount, margin: "0px 0px -24px 0px" }}
    >
      {children}
    </MotionTag>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: ChoreographyTag;
  duration?: number;
  y?: number;
}

/** Individual child item animated inside a StaggerGroup, static under reduced motion. */
export function StaggerItem({
  children,
  className,
  style,
  as = "div",
  duration = 0.36,
  y = 10,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} style={style}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_TAGS[as];
  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EDITORIAL_EASE },
    },
  };

  return (
    <MotionTag className={className} style={style} variants={variants}>
      {children}
    </MotionTag>
  );
}

export interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Kept for API compatibility; uses a zero-jank one-shot GPU reveal instead of per-frame 4K resampling. */
  offset?: number;
  scaleRange?: [number, number];
}

/** Smooth, zero-lag GPU reveal wrapper for editorial photography (avoids continuous 4K texture resampling). */
export function ParallaxFrame({
  children,
  className,
  style,
}: ParallaxFrameProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        className={className}
        style={{ position: "relative", overflow: "hidden", ...style }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
