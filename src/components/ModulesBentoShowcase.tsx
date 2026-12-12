"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { platformModules, type PlatformModule } from "@/data/platformModules";

interface ModulesBentoShowcaseProps {
  mode: "home" | "carousel";
  theme?: "light" | "dark";
}

const LIGHT_CARD_STYLES: Record<
  string,
  { glowClass: string; strokeColor: string }
> = {
  "01": {
    glowClass: "from-blue-50/85 via-white to-white hover:border-blue-300",
    strokeColor: "rgba(37, 99, 235, 0.42)",
  },
  "02": {
    glowClass: "from-amber-50/85 via-white to-white hover:border-amber-300",
    strokeColor: "rgba(217, 119, 6, 0.42)",
  },
  "03": {
    glowClass: "from-emerald-50/85 via-white to-white hover:border-emerald-300",
    strokeColor: "rgba(5, 150, 105, 0.42)",
  },
  "04": {
    glowClass: "from-violet-50/85 via-white to-white hover:border-violet-300",
    strokeColor: "rgba(124, 58, 237, 0.42)",
  },
  "05": {
    glowClass: "from-rose-50/85 via-white to-white hover:border-rose-300",
    strokeColor: "rgba(225, 29, 72, 0.42)",
  },
  "06": {
    glowClass: "from-sky-50/85 via-white to-white hover:border-sky-300",
    strokeColor: "rgba(2, 132, 199, 0.42)",
  },
};

function BentoGroup({
  cards,
  theme = "dark",
}: {
  cards: PlatformModule[];
  theme?: "light" | "dark";
}) {
  const [featured, second, third] = cards;
  if (!featured || !second || !third) return null;

  const isLight = theme === "light";
  const featuredLight = LIGHT_CARD_STYLES[featured.num];
  const featuredGlow = isLight
    ? featuredLight?.glowClass ?? "from-slate-50 via-white to-white"
    : featured.glowClass;
  const featuredStroke = isLight
    ? featuredLight?.strokeColor ?? "rgba(37, 99, 235, 0.35)"
    : featured.strokeColor;

  return (
    <div className="grid lg:grid-cols-2 gap-5 items-stretch">
      {/* Large Featured Card (left) */}
      <div
        className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${featuredGlow} p-7 sm:p-9 flex flex-col justify-between min-h-[380px] lg:min-h-[430px] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.01] ${
          isLight
            ? "border-slate-200/90 shadow-sm hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
            : "border-white/10 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 ${
            isLight ? "bento-dot-pattern-light opacity-75" : "bento-dot-pattern opacity-60"
          }`}
        />

        <div className="relative z-10 flex items-start justify-between">
          <span
            className="text-5xl sm:text-6xl font-bold tracking-tight select-none leading-none"
            style={{
              color: "transparent",
              WebkitTextStroke: `1.5px ${featuredStroke}`,
            }}
          >
            {featured.num}
          </span>
        </div>

        <div className="relative z-10 my-4 flex items-center justify-center">
          <div
            className="animate-robot-float"
            style={{ animationDelay: featured.delay }}
          >
            <img
              src={featured.image}
              alt={featured.title}
              className={`w-44 h-44 sm:w-52 sm:h-52 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
                isLight
                  ? "drop-shadow-[0_14px_24px_rgba(15,23,42,0.18)]"
                  : "drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)]"
              }`}
            />
          </div>
        </div>

        <div className="relative z-10 space-y-2">
          <h3
            className={`text-2xl font-bold ${
              isLight ? "text-gray-900" : "text-white"
            }`}
          >
            {featured.title}
          </h3>
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isLight ? "text-gray-600" : "text-slate-300/90"
            }`}
          >
            {featured.description}
          </p>
        </div>
      </div>

      {/* Two Stacked Cards (right) */}
      <div className="grid gap-5">
        {[second, third].map((card) => {
          const cardLight = LIGHT_CARD_STYLES[card.num];
          const cardGlow = isLight
            ? cardLight?.glowClass ?? "from-slate-50 via-white to-white"
            : card.glowClass;
          const cardStroke = isLight
            ? cardLight?.strokeColor ?? "rgba(37, 99, 235, 0.35)"
            : card.strokeColor;

          return (
            <div
              key={card.num}
              className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${cardGlow} p-6 sm:p-7 flex flex-col justify-between min-h-[205px] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.015] ${
                isLight
                  ? "border-slate-200/90 shadow-sm hover:shadow-[0_18px_42px_rgba(15,23,42,0.12)]"
                  : "border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-0 ${
                  isLight ? "bento-dot-pattern-light opacity-70" : "bento-dot-pattern opacity-55"
                }`}
              />

              <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
                <div
                  className="animate-robot-float"
                  style={{ animationDelay: card.delay }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className={`w-20 h-20 sm:w-24 sm:h-24 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
                      isLight
                        ? "drop-shadow-[0_10px_18px_rgba(15,23,42,0.16)]"
                        : "drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                    }`}
                  />
                </div>

                <span
                  className="text-3xl sm:text-4xl font-bold tracking-tight select-none leading-none"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1.5px ${cardStroke}`,
                  }}
                >
                  {card.num}
                </span>
              </div>

              <div className="relative z-10 space-y-1.5">
                <h3
                  className={`text-xl font-bold ${
                    isLight ? "text-gray-900" : "text-white"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight ? "text-gray-600" : "text-slate-300/85"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ModulesBentoShowcase({
  mode,
  theme = "dark",
}: ModulesBentoShowcaseProps) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const isLight = theme === "light";
  const slides = [
    platformModules.slice(0, 3),
    platformModules.slice(3, 6),
  ];

  useEffect(() => {
    if (mode !== "carousel" || paused) return;
    const id = setInterval(() => {
      setSlide((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => clearInterval(id);
  }, [mode, paused]);

  if (mode === "home") {
    return (
      <div className="space-y-10">
        <BentoGroup cards={slides[0]} theme={theme} />
        <div className="text-center pt-2">
          <Link
            href="/services#core-modules"
            className={`group inline-flex h-12 items-center justify-center gap-2.5 px-7 py-0 rounded-xl font-semibold text-base transition-all duration-300 ${
              isLight
                ? "bg-white hover:bg-[#fd1a20] border border-gray-300 hover:border-[#fd1a20] text-gray-900 hover:text-white shadow-sm"
                : "bg-white/10 hover:bg-[#fd1a20] border border-white/15 hover:border-[#fd1a20] text-white"
            }`}
          >
            <span>Explore Our Services</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-8"
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${slide * 100}%)` }}
        >
          {slides.map((group, idx) => (
            <div key={idx} className="w-full shrink-0 px-0.5">
              <BentoGroup cards={group} theme={theme} />
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Pagination Pills */}
      <div
        className="flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Core modules slides"
      >
        {slides.map((_, idx) => {
          const isActive = slide === idx;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show modules ${idx === 0 ? "01 to 03" : "04 to 06"}`}
              onClick={() => setSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-8 bg-[#0ea5e9]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
