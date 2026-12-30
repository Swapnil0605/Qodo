"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";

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
 * Section 1: Full-screen Hero featuring:
 * - Centered "Where Every Child Plays to Learn!" headline lockup
 * - Preschool campus & playground illustration (hero_image_new.png)
 * - Rotating "learn more" badge
 */
export function MentalEdgeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const showFloatingNavRef = useRef(false);
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;

    const updateNavVisibility = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const nextShowNav = rect.bottom <= window.innerHeight * 0.5;
      if (nextShowNav !== showFloatingNavRef.current) {
        showFloatingNavRef.current = nextShowNav;
        setShowFloatingNav(nextShowNav);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavVisibility);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative w-full h-[100svh] overflow-hidden bg-[linear-gradient(90deg,#f6f2e7_0%,#faf9f5_50%,#f2f3e5_100%)] flex flex-col justify-between"
    >
      {/* Preschool Campus & Playground Hero Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[76px] sm:top-[92px] lg:top-[100px] bottom-0 z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_28px)]"
      >
        <img
          src="/images/hero/hero_image_new.png"
          alt="Eduneev Kids Preschool campus and outdoor playground"
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* Integrated Top Navbar */}
      <Navbar variant="hero-inline" floatingVisible={showFloatingNav} />

      {/* Center Typography Lockup (Positioned cleanly in upper-middle open sky above buildings) */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-start pt-6 sm:pt-10 md:pt-12 lg:pt-14 px-4 text-center select-none">
        <div className="w-full max-w-[1440px] flex flex-col items-center">
          <h1 className="flex flex-col items-center">
            <span className="font-sans font-light text-[#3f409e] tracking-[0.14em] leading-none text-[clamp(16px,min(3.2vw,5.2svh),46px)] drop-shadow-[0_2px_14px_rgba(255,255,255,0.95)]">
              Where Every Child
            </span>
            <span className="font-serif font-medium text-[#1d1b3a] leading-[0.9] tracking-[-0.02em] text-[clamp(40px,min(8vw,15svh),118px)] mt-2 drop-shadow-[0_4px_24px_rgba(255,255,255,0.98)]">
              Plays to Learn!
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Row: Rotating Spin Badge Right */}
      <div className="relative z-30 px-6 pb-6 sm:px-10 sm:pb-8 lg:px-14 lg:pb-10 flex items-end justify-end gap-6 pointer-events-none">
        <div className="pointer-events-auto hidden md:block mr-14 shrink-0">
          <HeroSpinBadge />
        </div>
      </div>
    </section>
  );
}
