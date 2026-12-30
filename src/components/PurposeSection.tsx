"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PurposeCard {
  number: string;
  ageGroup: string;
  title: string;
  description: string;
  highlights: string[];
  cardBg: string;
  titleColor: string;
  bodyColor: string;
  eyebrowColor: string;
  bulletDotColor: string;
  numberColor: string;
  ctaClass: string;
  image: string;
  imageAlt: string;
  recedeTiltDeg: number;
  enterTiltDeg: number;
}

const PURPOSE_CARDS: PurposeCard[] = [
  {
    number: "01",
    ageGroup: "Full-Day Care • 1.5 – 6 Years",
    title: "Daycare",
    description:
      "Caring hands nurturing young growing minds. Our supervised full-day care blends gentle routines, restful naps, and joyful group play in a warm, homelike environment.",
    highlights: [
      "Structured meal, rest & free-play schedules",
      "Age-appropriate indoor sensory toys & storytime",
      "Regular care notes and updates for parents",
    ],
    cardBg: "bg-[#464eb8]",
    titleColor: "text-white",
    bodyColor: "text-white/90",
    eyebrowColor: "text-white/75",
    bulletDotColor: "bg-white/80",
    numberColor: "text-white/10",
    ctaClass: "bg-white text-[#3f409e] hover:bg-white/90",
    image: "/images/Daycare_card.png",
    imageAlt: "Daycare outdoor playground and classroom illustration",
    enterTiltDeg: -2,
    recedeTiltDeg: -4.5,
  },
  {
    number: "02",
    ageGroup: "Early Steps • 1.5 – 2.5 Years",
    title: "Playgroup",
    description:
      "Fun-filled activities spark creativity and joy. Toddlers discover colours, music, movement, and friendly social routines through gentle, hands-on play.",
    highlights: [
      "Music, rhymes & sensory discovery corners",
      "Fine-motor games with safe educational toys",
      "Loving guidance for a happy first-school transition",
    ],
    cardBg: "bg-[#f4dce0]",
    titleColor: "text-[#5849b4]",
    bodyColor: "text-[#5849b4]/85",
    eyebrowColor: "text-[#5849b4]/70",
    bulletDotColor: "bg-[#5849b4]/75",
    numberColor: "text-[#5849b4]/12",
    ctaClass: "bg-[#3f409e] text-white hover:bg-[#2f2f80]",
    image: "/images/Playgroup_card.png",
    imageAlt: "Playgroup outdoor play area and preschool building illustration",
    enterTiltDeg: 2.5,
    recedeTiltDeg: 5,
  },
  {
    number: "03",
    ageGroup: "Foundation • 2.5 – 3.5 Years",
    title: "Nursery",
    description:
      "Early learning foundation for curious little explorers. Children build vocabulary, number curiosity, and creative confidence using international-quality educational aids.",
    highlights: [
      "Picture storytelling, phonics & early expression",
      "Shapes, sorting & hands-on pre-math activities",
      "Art, craft & supervised outdoor exploration",
    ],
    cardBg: "bg-[#9b4592]",
    titleColor: "text-white",
    bodyColor: "text-white/90",
    eyebrowColor: "text-white/75",
    bulletDotColor: "bg-white/80",
    numberColor: "text-white/12",
    ctaClass: "bg-white text-[#7e3276] hover:bg-white/90",
    image: "/images/Nursery_card.png",
    imageAlt: "Nursery activity garden and classroom building illustration",
    enterTiltDeg: -2.5,
    recedeTiltDeg: -4.5,
  },
  {
    number: "04",
    ageGroup: "Skill Building • 3.5 – 4.5 Years",
    title: "Junior KG",
    description:
      "Building skills with engaging lessons and play. Young learners strengthen reading readiness, early numeracy, and teamwork through interactive classroom experiences.",
    highlights: [
      "Phonics, sight words & pre-writing fluency",
      "Counting, patterns & joyful concept games",
      "Show-and-tell & collaborative group projects",
    ],
    cardBg: "bg-[#f4dce0]",
    titleColor: "text-[#5849b4]",
    bodyColor: "text-[#5849b4]/85",
    eyebrowColor: "text-[#5849b4]/70",
    bulletDotColor: "bg-[#5849b4]/75",
    numberColor: "text-[#5849b4]/12",
    ctaClass: "bg-[#3f409e] text-white hover:bg-[#2f2f80]",
    image: "/images/JuniorKG_card.png",
    imageAlt: "Junior KG playground and learning campus illustration",
    enterTiltDeg: 2,
    recedeTiltDeg: 4.5,
  },
  {
    number: "05",
    ageGroup: "Primary Readiness • 4.5 – 5.5 Years",
    title: "Senior KG",
    description:
      "Preparing bright minds for school and beyond. Our structured kindergarten program nurtures independent reading, logical thinking, and everyday confidence for primary school.",
    highlights: [
      "Fluent reading, sentence building & storytelling",
      "Early addition, subtraction & problem-solving",
      "Confidence, good habits & formal school readiness",
    ],
    cardBg: "bg-[#3962a4]",
    titleColor: "text-white",
    bodyColor: "text-white/90",
    eyebrowColor: "text-white/75",
    bulletDotColor: "bg-white/80",
    numberColor: "text-white/12",
    ctaClass: "bg-white text-[#2c4e87] hover:bg-white/90",
    image: "/images/Senior_KG.png",
    imageAlt: "Senior KG school campus and play area illustration",
    enterTiltDeg: -2,
    recedeTiltDeg: 0,
  },
];

// Scroll progress windows [enterStart, enterEnd] and [recedeStart, recedeEnd] per card
const CARD_WINDOWS = [
  { enterStart: 0.06, enterEnd: 0.21, recedeStart: 0.26, recedeEnd: 0.41 },
  { enterStart: 0.26, enterEnd: 0.41, recedeStart: 0.45, recedeEnd: 0.6 },
  { enterStart: 0.45, enterEnd: 0.6, recedeStart: 0.64, recedeEnd: 0.79 },
  { enterStart: 0.64, enterEnd: 0.79, recedeStart: 0.83, recedeEnd: 0.96 },
  { enterStart: 0.83, enterEnd: 0.96, recedeStart: 1.1, recedeEnd: 1.2 },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

const subscribeReducedMotion = (cb: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Section 3: Dark indigo "lead every campus with clarity." backdrop
 * followed by 4 scroll-stacked, gently tilting mountain cards.
 */
export function PurposeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const titleEl = titleRef.current;
    if (!section) return;

    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(1, section.offsetHeight - vh);
      const p = clamp01(-rect.top / totalScrollable);

      if (titleEl) {
        const dimT = clamp01((p - 0.1) / 0.15);
        const titleOpacity = 1 - dimT * 0.75;
        const titleScale = 1 - dimT * 0.06;
        titleEl.style.opacity = titleOpacity.toFixed(3);
        titleEl.style.transform = `scale(${titleScale.toFixed(4)})`;
      }

      const offscreenY = vh * 1.05;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const win = CARD_WINDOWS[idx];
        const card = PURPOSE_CARDS[idx];

        const enterRaw = clamp01(
          (p - win.enterStart) / (win.enterEnd - win.enterStart)
        );
        const enterT = easeOutCubic(enterRaw);

        const recedeRaw = clamp01(
          (p - win.recedeStart) / (win.recedeEnd - win.recedeStart)
        );
        const recedeT = easeInOutQuad(recedeRaw);

        // Hide older buried cards once 2 cards ahead have stacked over them
        let buriedFade = 1;
        if (idx < PURPOSE_CARDS.length - 2) {
          const twoAheadStart = CARD_WINDOWS[idx + 2].enterStart;
          const twoAheadEnd = CARD_WINDOWS[idx + 2].enterEnd;
          buriedFade =
            1 - clamp01((p - twoAheadStart) / (twoAheadEnd - twoAheadStart));
        }

        const translateY =
          (1 - enterT) * offscreenY + recedeT * (vh < 720 ? -22 : -30);
        const scale = 1 - recedeT * 0.085;
        const rotate =
          (1 - enterT) * card.enterTiltDeg + recedeT * card.recedeTiltDeg;

        cardEl.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${rotate.toFixed(2)}deg)`;
        cardEl.style.opacity = (enterRaw > 0 ? buriedFade : 0).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCards);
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
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Courses at Eduneev Kids Preschool"
      className={`relative w-full bg-[#211b52] ${
        reducedMotion ? "py-24" : "h-[540svh] sm:h-[580svh]"
      }`}
    >
      <div
        className={`${
          reducedMotion
            ? "mx-auto w-full px-3 sm:px-7 max-w-[1436px] space-y-12"
            : "sticky top-0 w-full h-[100svh] overflow-hidden flex items-center justify-center bg-[radial-gradient(circle_at_50%_46%,#322a7c_0%,#211b52_54%,#17133c_100%)]"
        }`}
      >
        {/* Background Centered Display Title */}
        <div
          ref={titleRef}
          className={`${
            reducedMotion
              ? "text-center pb-6"
              : "relative z-10 px-6 text-center select-none will-change-[transform,opacity]"
          }`}
        >
          <div className="inline-flex flex-col items-center">
            <p className="font-sans font-light text-white tracking-[0.21em] leading-none text-[clamp(18px,3.6vw,52px)]">
              explore
            </p>
            <h2 className="font-serif font-medium text-white leading-[0.84] tracking-[-0.02em] text-[clamp(62px,14vw,190px)] mt-1">
              Our Courses.
            </h2>
          </div>
        </div>

        {/* Stacked Full-Width Cards Stage */}
        <div
          className={
            reducedMotion
              ? "space-y-8"
              : "pointer-events-none absolute inset-x-0 top-[92px] sm:top-[106px] bottom-4 sm:bottom-6 z-20 flex items-center justify-center"
          }
        >
          <div
            className={
              reducedMotion
                ? "space-y-8"
                : "relative w-[calc(100vw-24px)] sm:w-[calc(100vw-56px)] max-w-[1380px] h-full max-h-[760px]"
            }
          >
            {PURPOSE_CARDS.map((card, idx) => (
              <div
                key={card.number}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={
                  reducedMotion
                    ? undefined
                    : { zIndex: idx + 1, opacity: 0 }
                }
                className={
                  reducedMotion
                    ? "w-full"
                    : "pointer-events-auto absolute inset-0 origin-center will-change-[transform,opacity]"
                }
              >
                <article
                  className={`relative w-full ${
                    reducedMotion
                      ? "min-h-[420px] sm:min-h-[500px]"
                      : "h-full"
                  } rounded-[26px] sm:rounded-[34px] overflow-hidden ${card.cardBg} shadow-[0_28px_70px_rgba(8,6,28,0.45)] flex flex-col justify-between`}
                >
                  {/* Top-Left Title, Copy, Highlights & Learn More Action */}
                  <div className="relative z-30 p-6 sm:p-10 lg:p-12 max-w-2xl">
                    <p
                      className={`font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-1.5 ${card.eyebrowColor}`}
                    >
                      {card.ageGroup}
                    </p>
                    <h3
                      className={`font-serif font-medium leading-[0.94] tracking-[-0.02em] text-[clamp(34px,5vw,70px)] ${card.titleColor}`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`font-sans text-sm sm:text-base lg:text-[17px] leading-relaxed mt-2.5 sm:mt-3.5 max-w-[540px] ${card.bodyColor}`}
                    >
                      {card.description}
                    </p>
                    <ul className="mt-3 sm:mt-4 space-y-1.5 max-w-[520px]">
                      {card.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 font-sans text-xs sm:text-sm leading-snug ${card.bodyColor}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${card.bulletDotColor}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/services"
                      className={`mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 font-sans text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-300 hover:scale-[1.03] ${card.ctaClass}`}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </Link>
                  </div>

                  {/* Faint Background Serif Number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute right-5 sm:right-12 top-5 sm:top-8 z-10 font-serif font-normal leading-[0.85] text-[clamp(110px,18vw,250px)] ${card.numberColor}`}
                  >
                    {card.number}
                  </span>

                  {/* Bottom Panoramic Course Playground Artwork */}
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="pointer-events-none select-none absolute inset-0 z-20 w-full h-full object-cover object-bottom scale-[1.015] origin-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_48%,black_56%)]"
                  />
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
