"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type SegmentKey = "preschool" | "school" | "college" | "support";

interface ZigZagCardItem {
  key: SegmentKey;
  eyebrow: string;
  title: string;
  description: string;
  bgColor: string;
  alignClass: string;
  pattern: "blue" | "red" | "purple" | "teal";
}

const zigzagCards: ZigZagCardItem[] = [
  {
    key: "preschool",
    eyebrow: "Preschools & Daycares",
    title: "Built for Early Childhood Learning",
    description:
      "Simplify daily routines, child behaviour notes, fee schedules, digital receipts, and parent updates across Playgroup, Nursery, LKG, UKG & Daycare.",
    bgColor: "bg-[#0545ff]",
    alignClass: "md:mr-auto md:ml-0",
    pattern: "blue",
  },
  {
    key: "school",
    eyebrow: "K–12 Schools",
    title: "Organized School Administration",
    description:
      "Unify class & section management, teacher coordination, live attendance, homework tracking, fee collection, and digital bonafide or leaving certificates.",
    bgColor: "bg-[#e3122b]",
    alignClass: "md:ml-auto md:mr-0",
    pattern: "red",
  },
  {
    key: "college",
    eyebrow: "Colleges & Institutes",
    title: "Centralized Higher-Ed Operations",
    description:
      "Manage academic departments, degree programmes, courses, faculty coordination, student records, and course-wise fee analytics from one system.",
    bgColor: "bg-[#4c0882]",
    alignClass: "md:mr-auto md:ml-[14%]",
    pattern: "purple",
  },
  {
    key: "support",
    eyebrow: "Campus Support",
    title: "Guided Onboarding & Mobile Portals",
    description:
      "Launch smoothly with structured data migration, role-based portals for principals and staff, and connected mobile apps for every campus family.",
    bgColor: "bg-[#066e5b]",
    alignClass: "md:ml-auto md:mr-[10%]",
    pattern: "teal",
  },
];

function CardGeometricArt({ pattern }: { pattern: ZigZagCardItem["pattern"] }) {
  if (pattern === "blue") {
    return (
      <svg
        viewBox="0 0 460 300"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-30 transition-opacity duration-500 group-hover:opacity-50"
      >
        <path
          d="M0 95 L145 112 L420 155"
          stroke="white"
          strokeWidth="1.25"
        />
        <path d="M228 0 V132" stroke="white" strokeWidth="1.25" />
        <path
          d="M36 0 C64 46, 132 58, 178 40 C205 28, 214 12, 216 0"
          stroke="white"
          strokeWidth="1.25"
        />
        <circle cx="188" cy="118" r="46" stroke="white" strokeWidth="1.25" />
        <path
          d="M442 28 C398 76, 386 196, 405 300"
          stroke="white"
          strokeWidth="1.25"
        />
        <path d="M0 78 C24 96, 24 148, 0 166" stroke="white" strokeWidth="1.25" />
      </svg>
    );
  }

  if (pattern === "red") {
    return (
      <svg
        viewBox="0 0 460 300"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-30 transition-opacity duration-500 group-hover:opacity-50"
      >
        <path d="M0 105 H175" stroke="white" strokeWidth="1.25" />
        <path d="M250 185 V300" stroke="white" strokeWidth="1.25" />
        <path d="M98 105 V300" stroke="white" strokeWidth="1.25" />
        <path
          d="M170 112 C164 60, 224 18, 306 20 C388 22, 434 72, 436 144 C438 205, 392 224, 326 208 C258 192, 176 164, 170 112 Z"
          stroke="white"
          strokeWidth="1.25"
        />
        <path
          d="M350 0 C350 28, 362 46, 390 52"
          stroke="white"
          strokeWidth="1.25"
        />
        <path d="M0 44 C44 82, 42 192, 0 250" stroke="white" strokeWidth="1.25" />
      </svg>
    );
  }

  if (pattern === "purple") {
    return (
      <svg
        viewBox="0 0 460 300"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-30 transition-opacity duration-500 group-hover:opacity-50"
      >
        <path d="M0 142 H225" stroke="white" strokeWidth="1.25" />
        <path d="M0 24 L112 142" stroke="white" strokeWidth="1.25" />
        <path
          d="M52 142 C58 64, 128 24, 204 28 C258 31, 294 62, 312 104"
          stroke="white"
          strokeWidth="1.25"
        />
        <circle cx="318" cy="146" r="82" stroke="white" strokeWidth="1.25" />
        <path
          d="M342 0 C340 44, 372 78, 424 88 L460 92"
          stroke="white"
          strokeWidth="1.25"
        />
        <path d="M362 216 L432 300" stroke="white" strokeWidth="1.25" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 460 300"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-30 transition-opacity duration-500 group-hover:opacity-50"
    >
      <circle cx="120" cy="78" r="58" stroke="white" strokeWidth="1.25" />
      <path d="M0 165 H460" stroke="white" strokeWidth="1.25" />
      <path d="M295 0 V165" stroke="white" strokeWidth="1.25" />
      <path
        d="M295 165 C295 235, 355 275, 435 268"
        stroke="white"
        strokeWidth="1.25"
      />
      <path d="M40 245 C96 208, 174 206, 232 248" stroke="white" strokeWidth="1.25" />
    </svg>
  );
}

/**
 * Sticky fixed headline behind alternating zig-zag scrolling feature cards.
 */
export function InstitutionSegmentsGrid() {
  return (
    <div className="relative">
      {/* Pinned Background Headline: visible first, covered by scrolling zig-zag cards, and revealed cleanly after */}
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-6 pointer-events-none z-0">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-slate-400">
            About Qodo
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            Empowering Modern Education
          </h2>
        </div>
      </div>

      {/* Zig-Zag Cards Track */}
      <div className="relative z-10 container pt-4 pb-[44vh]">
        <div className="flex flex-col gap-20 sm:gap-28 md:gap-32">
          {zigzagCards.map((card) => (
            <div
              key={card.key}
              id={`segment-card-${card.key}`}
              className={`group relative overflow-hidden w-full md:w-[440px] lg:w-[480px] min-h-[290px] sm:min-h-[320px] ${card.bgColor} ${card.alignClass} p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out hover:-translate-y-1.5`}
            >
              <CardGeometricArt pattern={card.pattern} />

              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                  {card.eyebrow}
                </span>
              </div>

              <div className="relative z-10 space-y-3 pt-10">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {card.description}
                </p>
                <div className="pt-2">
                  <Link
                    href="/services"
                    className="inline-flex h-12 items-center gap-2 px-5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-gray-900 border border-white/25 text-sm font-semibold transition-all duration-300"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
