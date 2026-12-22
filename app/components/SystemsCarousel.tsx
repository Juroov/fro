"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { SystemEnquiryLink } from "./SystemEnquiry";
import s from "./SystemsCarousel.module.css";

export type SolarSystemItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
  bestFor: string;
};

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function SystemsCarousel({
  items,
}: {
  items: readonly SolarSystemItem[];
}) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const shouldReduce = useReducedMotion();

  const count = items.length;
  if (count === 0) return null;

  const prevIndex = (active - 1 + count) % count;
  const nextIndex = (active + 1) % count;
  const current = items[active];
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  const goTo = (index: number, nextDirection?: 1 | -1) => {
    const normalized = (index + count) % count;
    if (normalized === active) return;
    setDirection(nextDirection ?? (normalized > active ? 1 : -1));
    setActive(normalized);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1, -1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1, 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0, -1);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1, 1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goTo(active + 1, 1);
      else goTo(active - 1, -1);
    }
  };

  const counter = `${String(active + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;

  return (
    <div
      className={s.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Solar systems"
      onKeyDown={handleKeyDown}
    >
      <div
        className={s.stage}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className={s.peek}
          onClick={() => goTo(prevIndex, -1)}
          aria-label={`Focus previous system: ${prevItem.title}`}
        >
          <span className={s.peekFrame}>
            <Image
              src={prevItem.image}
              alt=""
              fill
              quality={90}
              loading="eager"
              sizes="26vw"
            />
          </span>
        </button>

        <div className={s.focusFrame}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.title}
              className={s.focusSlide}
              initial={
                shouldReduce
                  ? false
                  : { opacity: 0.4, x: direction * 14, scale: 0.992 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                shouldReduce
                  ? { opacity: 0 }
                  : { opacity: 0.4, x: direction * -14, scale: 0.992 }
              }
              transition={{
                duration: shouldReduce ? 0 : 0.26,
                ease: EDITORIAL_EASE,
              }}
            >
              <Image
                src={current.image}
                alt={current.alt}
                fill
                quality={90}
                loading="eager"
                sizes="(max-width: 900px) 100vw, 72vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className={s.peek}
          onClick={() => goTo(nextIndex, 1)}
          aria-label={`Focus next system: ${nextItem.title}`}
        >
          <span className={s.peekFrame}>
            <Image
              src={nextItem.image}
              alt=""
              fill
              quality={90}
              loading="eager"
              sizes="26vw"
            />
          </span>
        </button>
      </div>

      <div className={s.detailPanel}>
        <div className={s.detailHeader}>
          <span className={s.counter} aria-hidden="true">
            {counter}
          </span>
          <div className={s.controls}>
            <button
              type="button"
              className={s.arrowButton}
              onClick={() => goTo(active - 1, -1)}
              aria-label="Previous system"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={s.arrowButton}
              onClick={() => goTo(active + 1, 1)}
              aria-label="Next system"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={s.detailLive} aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={current.title}
              className={s.detailBody}
              aria-label={`${current.title} (${active + 1} of ${count})`}
              initial={shouldReduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{
                duration: shouldReduce ? 0 : 0.22,
                ease: EDITORIAL_EASE,
              }}
            >
              <div className={s.detailCopy}>
                <h3>{current.title}</h3>
                <p className={s.description}>{current.description}</p>
              </div>
              <div className={s.detailMeta}>
                <div className={s.fit}>
                  <strong>Best for</strong>
                  <span>{current.bestFor}</span>
                </div>
                <SystemEnquiryLink system={current.title} />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <div
        className={s.selector}
        role="group"
        aria-label="Choose a solar system"
      >
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.title}
              type="button"
              className={s.selectorButton}
              aria-pressed={isActive}
              onClick={() => goTo(index)}
            >
              <span className={s.selectorIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={s.selectorTitle}>{item.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
