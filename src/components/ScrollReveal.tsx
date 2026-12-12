"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant =
  | "fade-up"
  | "split-blur"
  | "fade-left"
  | "fade-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
  threshold?: number;
  once?: boolean;
}

const VARIANT_CLASSES: Record<
  RevealVariant,
  { hidden: string; visible: string }
> = {
  "fade-up": {
    hidden: "opacity-0 translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  "split-blur": {
    hidden: "opacity-0 translate-y-6 blur-[6px] scale-[0.98]",
    visible: "opacity-100 translate-y-0 blur-0 scale-100",
  },
  "fade-left": {
    hidden: "opacity-0 -translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  "fade-right": {
    hidden: "opacity-0 translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  "zoom-in": {
    hidden: "opacity-0 scale-[0.94] translate-y-5",
    visible: "opacity-100 scale-100 translate-y-0",
  },
};

/**
 * Animates child blocks into view smoothly using IntersectionObserver on scroll.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "fade-up",
  threshold = 0.14,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  const stateClass = visible
    ? VARIANT_CLASSES[variant].visible
    : VARIANT_CLASSES[variant].hidden;

  return (
    <div
      ref={ref}
      data-scroll-reveal={visible ? "visible" : "hidden"}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}

interface ScrollTextRevealProps {
  text: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  staggerMs?: number;
  baseDelayMs?: number;
}

/**
 * Word-by-word masked slide & focus reveal triggered when text scrolls into view.
 */
export function ScrollTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  staggerMs = 55,
  baseDelayMs = 0,
}: ScrollTextRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.trim().split(/\s+/);

  return (
    <div ref={ref} data-scroll-text={visible ? "visible" : "hidden"}>
      <Tag className={className} aria-label={text}>
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden align-bottom py-[2px]">
              <span
                data-scroll-word=""
                style={{ transitionDelay: `${baseDelayMs + index * staggerMs}ms` }}
                className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  visible
                    ? "translate-y-0 opacity-100 blur-0"
                    : "translate-y-[110%] opacity-0 blur-[4px]"
                }`}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    </div>
  );
}
