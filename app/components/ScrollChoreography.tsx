"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";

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

/** Subtle vertical reveal on scroll with immediate static fallback under prefers-reduced-motion. */
export function Reveal({
  children,
  className,
  style,
  as = "div",
  delay = 0,
  duration = 0.55,
  y = 16,
  amount = 0.15,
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
      viewport={{ once: true, amount }}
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

/** Coordinates staggered entry for child StaggerItem elements on scroll into view. */
export function StaggerGroup({
  children,
  className,
  style,
  as = "div",
  stagger = 0.08,
  delayChildren = 0.04,
  amount = 0.15,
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
      viewport={{ once: true, amount }}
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
  duration = 0.5,
  y = 16,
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
  /** Vertical travel in pixels across the viewport scroll span (GPU transform only). */
  offset?: number;
  /** Subtle scale settle range across scroll progress; defaults to [1.05, 1.02] to prevent edge reveal. */
  scaleRange?: [number, number];
}

/** Subtle GPU-only vertical parallax and scale settle wrapper for editorial photography. */
export function ParallaxFrame({
  children,
  className,
  style,
  offset = 8,
  scaleRange = [1.05, 1.02],
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  if (shouldReduceMotion) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={{ position: "relative", overflow: "hidden", ...style }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          y,
          scale,
          willChange: "transform",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
