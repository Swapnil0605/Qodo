"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";

const HERO_EYEBROWS = [
  "every preschool",
  "every school",
  "every college",
] as const;

type EyebrowPhase = "visible" | "scattering" | "entering";

/**
 * Circular rotating CTA badge linking to /services.
 */
function HeroSpinBadge() {
  return (
    <Link
      href="/services"
      aria-label="Learn more about Qodo services"
      className="group relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 lg:w-[112px] lg:h-[112px] rounded-full bg-[#3f409e] text-white shadow-[0_12px_32px_rgba(63,64,158,0.28)] hover:scale-105 transition-transform duration-300"
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="w-full h-full animate-[spin_16s_linear_infinite]"
      >
        <defs>
          <path
            id="heroSpinCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-script text-[13.5px] font-semibold tracking-[0.06em]"
        >
          <textPath href="#heroSpinCircle" startOffset="0%">
            • learn more • learn more • learn more
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="absolute w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/**
 * Section 1: Full-screen white Hero featuring:
 * - Restored scattered-blur cycling eyebrow + giant serif "matters." lockup with horizontal scroll split
 * - Three simultaneous campus illustrations (preschool left, school center-bottom, college right)
 *   filling the open flanks cleanly without covering the main headline
 * - Scroll-revealed bottom-left Qodo lead statement + rotating "learn more" badge
 */
export function MentalEdgeHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [eyebrowIndex, setEyebrowIndex] = useState(0);
  const [eyebrowPhase, setEyebrowPhase] = useState<EyebrowPhase>("visible");

  useEffect(() => {
    let t1 = 0;
    let t2 = 0;
    const cycleTimer = window.setInterval(() => {
      setEyebrowPhase("scattering");
      t1 = window.setTimeout(() => {
        setEyebrowIndex((prev) => (prev + 1) % HERO_EYEBROWS.length);
        setEyebrowPhase("entering");
        t2 = window.setTimeout(() => {
          setEyebrowPhase("visible");
        }, 50);
      }, 460);
    }, 3200);

    return () => {
      window.clearInterval(cycleTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      stage.style.setProperty("--hero-p", "0");
      stage.style.setProperty("--hero-lead", "1");
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const totalScrollable = Math.max(
        1,
        track.offsetHeight - window.innerHeight
      );
      const raw = -rect.top / totalScrollable;
      const p = Math.min(1, Math.max(0, raw));
      const lead = Math.min(1, Math.max(0, (p - 0.18) * 1.85));
      stage.style.setProperty("--hero-p", p.toFixed(4));
      stage.style.setProperty("--hero-lead", lead.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentEyebrow = HERO_EYEBROWS[eyebrowIndex];

  return (
    <section
      ref={trackRef}
      aria-label="Hero"
      className="relative w-full bg-white h-[185svh]"
    >
      <div
        ref={stageRef}
        style={
          {
            "--hero-p": "0",
            "--hero-lead": "0",
          } as React.CSSProperties
        }
        className="sticky top-0 w-full h-[100svh] overflow-hidden bg-white flex flex-col justify-between"
      >
        {/* Three Campus Illustrations placed in Left, Bottom-Center & Right zones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Left Flank: Preschool */}
          <div
            style={{
              transform:
                "translate3d(0, calc(var(--hero-p, 0) * -18px), 0)",
            }}
            className="hidden md:block absolute left-3 lg:left-8 xl:left-12 bottom-[14%] lg:bottom-[15%] w-[26vw] max-w-[360px] will-change-transform"
          >
            <img
              src="/images/hero/preschool.png"
              alt="Preschool campus illustration"
              className="w-full h-auto object-contain animate-robot-float drop-shadow-[0_14px_28px_rgba(29,27,58,0.08)]"
            />
          </div>

          {/* Center-Bottom: School */}
          <div
            style={{
              transform:
                "translate3d(-50%, calc(var(--hero-p, 0) * -12px), 0)",
            }}
            className="hidden md:block absolute left-1/2 bottom-2 lg:bottom-4 w-[28vw] max-w-[400px] will-change-transform"
          >
            <img
              src="/images/hero/school.png"
              alt="K-12 school campus illustration"
              style={{ animationDelay: "0.7s" }}
              className="w-full h-auto object-contain animate-robot-float drop-shadow-[0_14px_28px_rgba(29,27,58,0.08)]"
            />
          </div>

          {/* Right Flank: College */}
          <div
            style={{
              transform:
                "translate3d(0, calc(var(--hero-p, 0) * -22px), 0)",
            }}
            className="hidden md:block absolute right-3 lg:right-8 xl:right-12 bottom-[16%] lg:bottom-[18%] w-[27vw] max-w-[385px] will-change-transform"
          >
            <img
              src="/images/hero/college.png"
              alt="College campus illustration"
              style={{ animationDelay: "1.4s" }}
              className="w-full h-auto object-contain animate-robot-float drop-shadow-[0_14px_28px_rgba(29,27,58,0.08)]"
            />
          </div>

          {/* Mobile Compact Bottom 3-Building Panorama (< 768px) */}
          <div className="md:hidden absolute inset-x-2 bottom-4 grid grid-cols-3 items-end gap-1.5 opacity-95">
            <img
              src="/images/hero/preschool.png"
              alt="Preschool campus illustration"
              className="w-full h-auto object-contain"
            />
            <img
              src="/images/hero/school.png"
              alt="School campus illustration"
              className="w-full h-auto object-contain"
            />
            <img
              src="/images/hero/college.png"
              alt="College campus illustration"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Integrated Top Navbar */}
        <Navbar variant="hero-inline" />

        {/* Center Typography Lockup (Positioned cleanly in upper-middle open sky above buildings) */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-start pt-4 sm:pt-8 md:pt-10 lg:pt-12 px-4 text-center select-none">
          <div className="w-full max-w-[1440px] flex flex-col items-center">
            {/* Scattered-Blur Cycling Eyebrow shifting LEFT on scroll */}
            <div
              style={{
                transform: "translate3d(calc(var(--hero-p, 0) * -12vw), 0, 0)",
              }}
              className="will-change-transform min-h-[1.2em] flex items-center justify-center"
            >
              <p
                key={HERO_EYEBROWS[eyebrowIndex]}
                aria-label={currentEyebrow}
                className="font-sans font-light text-[#3f409e] tracking-[0.205em] leading-none text-[clamp(22px,4.8vw,70px)] drop-shadow-[0_2px_14px_rgba(255,255,255,0.95)]"
              >
                {currentEyebrow.split("").map((ch, idx) => {
                  const scatterY = ((idx % 3) - 1) * 24;
                  const scatterX = ((idx % 5) - 2) * 8;
                  const isOut = eyebrowPhase !== "visible";
                  return (
                    <span
                      key={`${eyebrowIndex}-${idx}`}
                      style={{
                        transitionDelay: `${idx * 22}ms`,
                        transform: isOut
                          ? `translate3d(${scatterX}px, ${scatterY}px, 0) scale(0.92)`
                          : "translate3d(0, 0, 0) scale(1)",
                        filter: isOut ? "blur(7px)" : "blur(0px)",
                        opacity: isOut ? 0 : 1,
                      }}
                      className="inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  );
                })}
              </p>
            </div>

            {/* Huge Display Serif H1 shifting RIGHT on scroll */}
            <div
              style={{
                transform: "translate3d(calc(var(--hero-p, 0) * 10vw), 0, 0)",
              }}
              className="will-change-transform"
            >
              <h1 className="font-serif font-medium text-[#1d1b3a] leading-[0.8] tracking-[-0.02em] text-[clamp(72px,15.5vw,210px)] -mt-[0.1em] drop-shadow-[0_4px_24px_rgba(255,255,255,0.98)]">
                matters.
              </h1>
            </div>
          </div>
        </div>

        {/* Bottom Row: Rotating Spin Badge Right */}
        <div className="relative z-30 px-6 pb-6 sm:px-10 sm:pb-8 lg:px-14 lg:pb-10 flex items-end justify-end gap-6 pointer-events-none">
          <div
            style={{
              opacity: "var(--hero-lead, 0)",
              transform:
                "translate3d(0, calc((1 - var(--hero-lead, 0)) * 26px), 0) scale(calc(0.85 + var(--hero-lead, 0) * 0.15))",
            }}
            className="pointer-events-auto hidden md:block mr-14 shrink-0 will-change-[transform,opacity]"
          >
            <HeroSpinBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
