"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface NeedCard {
  eyebrow: string;
  title: string;
  bgColor: string;
  bullets: string[];
  image: string;
  imageAlt: string;
}

const NEED_CARDS: NeedCard[] = [
  {
    eyebrow: "HELP FOR",
    title: "PRESCHOOLS",
    bgColor: "bg-[#4a52b5]",
    bullets: [
      "Playgroup, Nursery, LKG, UKG and Daycare batches",
      "Daily routines, health and behaviour notes",
      "Instant child updates on the parent app",
      "Automated fee schedules and digital receipts",
      "Smooth enquiries and digital admissions",
    ],
    image: "/images/preschool_student.jpg",
    imageAlt: "Preschool early learning with Qodo software",
  },
  {
    eyebrow: "HELP FOR",
    title: "SCHOOLS",
    bgColor: "bg-[#a5445c]",
    bullets: [
      "Grade, section and class teacher allocation",
      "Live student and staff attendance tracking",
      "Homework, timetables and PTM scheduling",
      "Real-time fee collection and due reminders",
      "Digital bonafide and leaving certificates",
    ],
    image: "/images/school%20student.webp",
    imageAlt: "K-12 school administration with Qodo",
  },
  {
    eyebrow: "HELP FOR",
    title: "COLLEGES",
    bgColor: "bg-[#3962a4]",
    bullets: [
      "Departments, degree programmes and semesters",
      "B.Tech, B.Sc, B.A., B.Com and MBA course setup",
      "Faculty coordination and timetable control",
      "Course-wise fee slabs and pending analytics",
      "Centralized searchable student records",
    ],
    image: "/images/college_student.png",
    imageAlt: "College management using Qodo",
  },
  {
    eyebrow: "HELP FOR",
    title: "CAMPUSES",
    bgColor: "bg-[#9e4d97]",
    bullets: [
      "Live metrics for principals and management",
      "Dedicated mobile portals for every role",
      "Instant announcements and parent feeds",
      "Guided campus data migration and training",
      "Unified multi-branch institution control",
    ],
    image: "/images/Admissions%20%26%20Student%20Directory.png",
    imageAlt: "Unified campus management with Qodo",
  },
];

function NeedsSpinBadge({ id }: { id: string }) {
  return (
    <Link
      href="/services"
      aria-label="Learn more about Qodo services"
      className="group relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white text-[#3f409e] shadow-[0_12px_30px_rgba(29,27,58,0.28)] hover:scale-105 transition-transform duration-300"
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="w-full h-full animate-[spin_16s_linear_infinite]"
      >
        <defs>
          <path
            id={id}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-script text-[13.5px] font-semibold tracking-[0.06em]"
        >
          <textPath href={`#${id}`} startOffset="0%">
            • learn more • learn more • learn more
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="absolute w-5 h-5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/**
 * Section 2: "what is it that you need?" centered first on load,
 * then glides left until "what" touches the left edge while 4 cards
 * drop in from the top-right like bubbles and travel left in a wave form.
 */
export function NeedsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const canyonRef = useRef<HTMLImageElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const heading = headingRef.current;
    const canyon = canyonRef.current;
    if (!section || !track || !heading) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateAnimation = () => {
      const vw = window.innerWidth;
      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(
        1,
        section.offsetHeight - window.innerHeight
      );
      const rawP = -rect.top / totalScrollable;
      const p = reducedMotion ? 0 : Math.min(1, Math.max(0, rawP));

      // Total horizontal distance: headline starts centered, slides off left while 4 cards pan across screen
      const trackWidth = track.scrollWidth;
      const endOffset = vw < 640 ? vw * 0.06 : vw * 0.14;
      const totalPan = Math.max(0, trackWidth - vw + endOffset);
      const panX = p * totalPan;

      track.style.transform = `translate3d(${-panX}px, 0, 0)`;

      if (canyon) {
        canyon.style.transform = `translate3d(0, ${(-p * 3.5).toFixed(2)}%, 0)`;
      }

      // Apply bubble drop from top-right + continuous wave vertical motion per card
      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;

        if (reducedMotion) {
          cardEl.style.transform = "translate3d(0, 0, 0)";
          cardEl.style.opacity = "1";
          return;
        }

        // Card's horizontal center in viewport coordinates
        const cardLeftInTrack = cardEl.offsetLeft;
        const cardWidth = cardEl.offsetWidth;
        const cardCenterInViewport = cardLeftInTrack - panX + cardWidth * 0.5;
        const normX = cardCenterInViewport / Math.max(1, vw);

        // Top-right bubble drop when entering right edge (normX > 0.72)
        const enterT = Math.min(1, Math.max(0, (normX - 0.72) / 0.42));
        const dropY = -Math.pow(enterT, 1.35) * 230;
        const dropScale = 1 - enterT * 0.18;
        const dropTilt = enterT * 7;

        // Smooth undulating wave trajectory across the screen
        const waveY = Math.sin(normX * Math.PI * 1.6 + idx * 1.55) * 32;
        const waveTilt = Math.cos(normX * Math.PI * 1.35 + idx * 1.4) * 2.2;

        const finalY = dropY + waveY * (1 - enterT * 0.6);
        const finalTilt = dropTilt + waveTilt;

        cardEl.style.transform = `translate3d(0, ${finalY.toFixed(1)}px, 0) rotate(${finalTilt.toFixed(2)}deg) scale(${dropScale.toFixed(3)})`;
      });
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateAnimation();
        });
      }
    };

    updateAnimation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="What your institution needs"
      className="relative w-full h-[380svh] sm:h-[400svh] bg-white"
    >
      <div className="sticky top-0 w-full h-[100svh] overflow-hidden flex items-center bg-white">
        {/* Section 2 Illustrated Background (section2_BG.png) */}
        <img
          ref={canyonRef}
          src="/images/section2_BG.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-[-8%] sm:bottom-[-12%] w-full h-full object-cover object-bottom will-change-transform z-0"
        />

        {/* Combined Horizontal Track: Top-Sky Headline -> Bubble-Dropping Wave Cards */}
        <div
          ref={trackRef}
          className="relative z-20 flex h-full items-center will-change-transform"
        >
          {/* Lead Slide: Centered Upper-Sky Intro Headline ("what is it that you need?") */}
          <div
            ref={headingRef}
            className="w-screen shrink-0 self-start pt-[8svh] sm:pt-[3.5svh] px-6 flex flex-col items-center justify-start text-center select-none"
          >
            <div className="inline-flex flex-col items-start">
              <p className="font-sans font-light text-[#5849b4] tracking-[0.205em] leading-none text-[clamp(22px,min(4.6vw,7.5svh),68px)] pl-1">
                what is it that
              </p>
              <h2 className="font-serif font-medium text-[#5849b4] leading-[0.82] tracking-[-0.02em] text-[clamp(60px,min(13vw,22svh),190px)] mt-1">
                you need?
              </h2>
            </div>
          </div>

          {/* 4 Cards entering from top-right right as "what" reaches left edge */}
          <div className="flex items-center gap-8 sm:gap-12 lg:gap-16 ml-[12vw] sm:ml-[14vw] pr-16 sm:pr-28">
            {NEED_CARDS.map((card, idx) => (
              <div
                key={card.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="relative shrink-0 will-change-transform"
              >
                <article
                  className={`group relative w-[84vw] sm:w-[66vw] md:w-[530px] lg:w-[600px] min-h-[310px] sm:min-h-[340px] lg:h-[42svh] lg:min-h-[340px] lg:max-h-[400px] rounded-[24px] sm:rounded-[28px] ${card.bgColor} p-6 sm:p-8 lg:p-9 flex flex-col justify-between shadow-[0_24px_60px_rgba(35,33,79,0.26)]`}
                >
                  {/* Clipped Inner Background & Portrait Layer */}
                  <div className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[28px] overflow-hidden">
                    <div className="hidden sm:block absolute right-4 bottom-0 w-[38%] h-[82%] rounded-t-[18px] overflow-hidden shadow-2xl">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className="w-full h-full object-cover object-top grayscale-[40%] contrast-105 group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Card Header */}
                  <div className="relative z-10 space-y-1.5 sm:max-w-[58%]">
                    <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium text-white leading-[0.95] tracking-[-0.01em]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Bullet Points */}
                  <ul className="relative z-10 space-y-1.5 sm:space-y-2 my-3 sm:max-w-[58%]">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white/95 leading-snug font-sans"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-white/85 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Mobile Link */}
                  <div className="relative z-20 sm:hidden pt-1">
                    <Link
                      href="/services"
                      className="font-script text-2xl text-white underline underline-offset-4"
                    >
                      Learn more →
                    </Link>
                  </div>

                  {/* Overlapping Circular Rotating Badge at Bottom-Right Corner */}
                  <div className="hidden sm:block absolute -bottom-8 right-10 z-30">
                    <NeedsSpinBadge id={`needs-spin-${idx}`} />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
