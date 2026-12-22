"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import s from "./ProcessTimeline.module.css";

export type ProcessStage = {
  number: string;
  title: string;
  description: string;
};

export interface ProcessTimelineProps {
  stages?: readonly ProcessStage[];
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const DEFAULT_STAGES: readonly ProcessStage[] = [
  {
    number: "01",
    title: "Site conversation",
    description:
      "We start with your goals, current power use, and the type of property you want to power.",
  },
  {
    number: "02",
    title: "Technical assessment",
    description:
      "The team reviews the site, available roof or ground area, electrical setup, and load requirements.",
  },
  {
    number: "03",
    title: "System proposal",
    description:
      "You receive a recommended system direction based on the assessment and your priorities.",
  },
  {
    number: "04",
    title: "Installation + testing",
    description:
      "FRO Solar installs, tests, and commissions the system before practical handover.",
  },
];

function StageGlyph({
  index,
  active,
  reduced,
}: {
  index: number;
  active: boolean;
  reduced: boolean;
}) {
  const delay = 0.08 + index * 0.08;
  const drawProps = (extraDelay = 0) =>
    reduced
      ? { initial: false, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: active
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: 0, opacity: 0 },
          transition: {
            pathLength: {
              duration: 0.36,
              delay: delay + extraDelay,
              ease: EDITORIAL_EASE,
            },
            opacity: { duration: 0.12, delay: delay + extraDelay },
          },
        };

  return (
    <svg
      className={s.glyph}
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {index === 0 && (
        <>
          <motion.path
            d="M4 6.5A2.5 2.5 0 0 1 6.5 4h15A2.5 2.5 0 0 1 24 6.5v10A2.5 2.5 0 0 1 21.5 19H11l-5 4.5V19H6.5A2.5 2.5 0 0 1 4 16.5Z"
            {...drawProps(0)}
          />
          <motion.path
            d="M9 10h10M9 13.5h6"
            stroke="var(--green-600)"
            {...drawProps(0.16)}
          />
        </>
      )}
      {index === 1 && (
        <>
          <motion.path
            d="M3 15.5 14 6.5l11 9M6.5 13v9.5h15V13"
            {...drawProps(0)}
          />
          <motion.path
            d="M10.5 16.5h7M14 13v7"
            stroke="var(--green-600)"
            {...drawProps(0.16)}
          />
        </>
      )}
      {index === 2 && (
        <>
          <motion.path
            d="M6.5 3.5H17l4.5 4.5v15.5a1 1 0 0 1-1 1h-14a1 1 0 0 1-1-1v-19a1 1 0 0 1 1-1Z"
            {...drawProps(0)}
          />
          <motion.path d="M17 3.5V8h4.5" {...drawProps(0.1)} />
          <motion.path
            d="M9.5 13h9v6.5h-9ZM14 13v6.5M9.5 16.25h9"
            stroke="var(--green-600)"
            {...drawProps(0.18)}
          />
        </>
      )}
      {index >= 3 && (
        <>
          <motion.path
            d="M4 17.5 8.5 7.5h11l4.5 10H4Zm5.5 4.5h9M14 17.5V22"
            {...drawProps(0)}
          />
          <motion.path
            d="m10.5 12.5 2.2 2.2 4.8-4.4"
            stroke="var(--green-600)"
            {...drawProps(0.16)}
          />
        </>
      )}
    </svg>
  );
}

/** Editorial 4-stage process timeline with animated hairline SVG conduit and architectural line-art glyphs. */
export default function ProcessTimeline({
  stages = DEFAULT_STAGES,
}: ProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.08 });
  const shouldReduceMotion = useReducedMotion();
  const reduced = Boolean(shouldReduceMotion);
  const active = reduced || isInView;

  return (
    <div ref={containerRef} className={s.timeline}>
      <ol className={s.list}>
        {stages.map((stage, index) => {
          const isLast = index === stages.length - 1;
          const segmentDelay = 0.08 + index * 0.11;
          const nodeDelay = 0.04 + index * 0.08;

          return (
            <li key={stage.number} className={s.stage}>
              <div className={s.rail} aria-hidden="true">
                <span className={s.node}>
                  <motion.span
                    className={s.nodeCore}
                    initial={reduced ? false : { scale: 0, opacity: 0 }}
                    animate={
                      active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
                    }
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: 0.32,
                            delay: nodeDelay,
                            ease: EDITORIAL_EASE,
                          }
                    }
                  />
                </span>

                <svg
                  className={`${s.conduitDesktop} ${
                    isLast ? s.conduitDesktopEnd : ""
                  }`}
                  viewBox="0 0 100 4"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="2"
                    x2="100"
                    y2="2"
                    className={s.conduitTrack}
                    vectorEffect="non-scaling-stroke"
                  />
                  <motion.line
                    x1="0"
                    y1="2"
                    x2="100"
                    y2="2"
                    className={s.conduitActive}
                    vectorEffect="non-scaling-stroke"
                    initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={
                      active
                        ? { pathLength: 1, opacity: 1 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            pathLength: {
                              duration: 0.34,
                              delay: segmentDelay,
                              ease: EDITORIAL_EASE,
                            },
                            opacity: { duration: 0.12, delay: segmentDelay },
                          }
                    }
                  />
                </svg>

                {!isLast && (
                  <svg
                    className={s.conduitMobile}
                    viewBox="0 0 4 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="2"
                      y1="0"
                      x2="2"
                      y2="100"
                      className={s.conduitTrack}
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.line
                      x1="2"
                      y1="0"
                      x2="2"
                      y2="100"
                      className={s.conduitActive}
                      vectorEffect="non-scaling-stroke"
                      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                      animate={
                        active
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              pathLength: {
                                duration: 0.34,
                                delay: segmentDelay,
                                ease: EDITORIAL_EASE,
                              },
                              opacity: { duration: 0.12, delay: segmentDelay },
                            }
                      }
                    />
                  </svg>
                )}
              </div>

              <motion.div
                className={s.content}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={
                  active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : {
                        duration: 0.36,
                        delay: 0.04 + index * 0.07,
                        ease: EDITORIAL_EASE,
                      }
                }
              >
                <div className={s.meta}>
                  <span className={s.number}>{stage.number}</span>
                  <StageGlyph index={index} active={active} reduced={reduced} />
                </div>
                <h3 className={s.title}>{stage.title}</h3>
                <p className={s.description}>{stage.description}</p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
