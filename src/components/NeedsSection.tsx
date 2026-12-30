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
    eyebrow: "ABOUT US • 01",
    title: "QUALITY EDUCATORS",
    bgColor: "bg-[#4a52b5]",
    bullets: [
      "Passionate, trained early-childhood teachers",
      "Warm, attentive guidance for every unique child",
      "Encouraging curiosity, creativity and confidence",
      "Consistent care and communication with parents",
    ],
    image: "/images/QUALITY%20EDUCATORS.png",
    imageAlt: "Quality educators at Eduneev Kids Preschool",
  },
  {
    eyebrow: "ABOUT US • 02",
    title: "PLAY TO LEARN",
    bgColor: "bg-[#a5445c]",
    bullets: [
      "Learning through joyful, structured play",
      "International-quality educational aids and toys",
      "Storytelling, art, music and sensory discovery",
      "Fun-filled daily activities tailored to young minds",
    ],
    image: "/images/PLAY%20TO%20LEARN.png",
    imageAlt: "Play-to-learn classroom activities at Eduneev Kids Preschool",
  },
  {
    eyebrow: "ABOUT US • 03",
    title: "SAFETY AND SECURITY",
    bgColor: "bg-[#3962a4]",
    bullets: [
      "Child-safe classrooms and secure play areas",
      "Continuous supervision and campus safety protocols",
      "Clean, hygienic and regularly sanitized spaces",
      "Peace of mind for every parent throughout the day",
    ],
    image: "/images/SAFETY%20AND%20SECURITY.png",
    imageAlt: "Safe and secure preschool campus at Eduneev Kids Preschool",
  },
  {
    eyebrow: "ABOUT US • 04",
    title: "HOMELIKE ENVIRONMENT",
    bgColor: "bg-[#9e4d97]",
    bullets: [
      "Warm, cheerful and nurturing atmosphere",
      "Gentle routines that help little ones feel at home",
      "Supportive spaces built for comfort and confidence",
      "A loving bridge between home and first schooling",
    ],
    image: "/images/HOMELIKE%20ENVIRONMENT.png",
    imageAlt: "Homelike preschool campus at Eduneev Kids Preschool",
  },
];

function NeedsSpinBadge({ id }: { id: string }) {
  return (
    <Link
      href="/about"
      aria-label="Learn more about Eduneev Kids Preschool"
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
      aria-label="About Eduneev Kids Preschool"
      className="relative w-full h-[380svh] sm:h-[400svh] bg-white"
    >
      <div className="sticky top-0 w-full h-[100svh] overflow-hidden flex items-center bg-white">
        {/* Section 2 Illustrated Background (section2_BG.png) */}
        <img
          ref={canyonRef}
          src="/images/section2_BG.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-[-10%] sm:bottom-[-14%] w-full h-full object-cover object-bottom will-change-transform z-0"
        />

        {/* Combined Horizontal Track: Top-Sky About Us -> Bubble-Dropping Wave Cards */}
        <div
          ref={trackRef}
          className="relative z-20 flex h-full items-center will-change-transform"
        >
          {/* Lead Slide: Centered Upper-Sky About Us Intro */}
          <div
            ref={headingRef}
            className="w-screen shrink-0 self-start pt-24 sm:pt-[102px] px-6 flex flex-col items-center justify-start text-center select-none"
          >
            <div className="inline-flex flex-col items-center max-w-4xl">
              <p className="font-sans font-semibold uppercase text-[#5849b4] tracking-[0.24em] leading-none text-[clamp(11px,1.1vw,14px)]">
                ABOUT US
              </p>
              <h2 className="font-serif font-medium text-[#5849b4] leading-[1.02] tracking-[-0.02em] text-[clamp(26px,min(4vw,6.2svh),58px)] mt-2">
                It&apos;s our passion to work with children at kindergarten.
              </h2>
              <p className="font-sans text-[#1d1b3a]/80 text-[clamp(13px,min(1.35vw,2.2svh),18px)] leading-relaxed max-w-2xl mt-2.5">
                Welcome to Eduneev Kids Preschool where we prioritize learning
                through play in a safe, fun-filled environment with
                international-quality educational aids.
              </p>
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
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Card Header */}
                  <div className="relative z-10 space-y-1.5 sm:max-w-[58%]">
                    <p className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-medium text-white leading-[1.0] tracking-[-0.01em]">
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
                      href="/about"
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
