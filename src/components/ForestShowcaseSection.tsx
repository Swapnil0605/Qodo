"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface GoogleReview {
  id: string;
  name: string;
  initial: string;
  avatarBg: string;
  timeAgo: string;
  text: string;
}

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "jagdeesh",
    name: "Jagdeesh",
    initial: "J",
    avatarBg: "bg-[#a83814]",
    timeAgo: "3 years ago",
    text: "The best school in Pune. My kid loves this school. All activities are very good. Teachers are very professional and caring. School premises is also very nice and clean.",
  },
  {
    id: "rahul",
    name: "Rahul Gaikwad",
    initial: "R",
    avatarBg: "bg-[#7a90a2]",
    timeAgo: "3 years ago",
    text: "Excellent school in pcmc area. All teachers are excellent, they pay special attention to every kid. Ruby mam is also superb teacher. I will highly recommend this school to everyone.",
  },
  {
    id: "sanchita",
    name: "Sanchita Shevate",
    initial: "S",
    avatarBg: "bg-[#be3b57]",
    timeAgo: "3 years ago",
    text: "In this school the teachers teach the children in a very nice way..here the sports activities are also very nice ..sanskar class in a very nice.. children are also very well taken care of....thank you.. eduneev kids..",
  },
  {
    id: "husen",
    name: "Husen Mujawar",
    initial: "H",
    avatarBg: "bg-[#4a52b5]",
    timeAgo: "2 years ago",
    text: "The school is good, the teaching method is very good . teacher is very kind",
  },
  {
    id: "manish",
    name: "MANISH INGAWLE",
    initial: "M",
    avatarBg: "bg-[#059669]",
    timeAgo: "2 years ago",
    text: "Teacher staff is very very good.They groom up their students very nicely ,all festivals are celebrated very enthusiastic, along with studies they develop good habits to their students.",
  },
  {
    id: "raviraj",
    name: "raviraj Bhosale",
    initial: "R",
    avatarBg: "bg-[#0284c7]",
    timeAgo: "2 years ago",
    text: "Nice school",
  },
  {
    id: "sujeet",
    name: "sujeet jaiswar",
    initial: "S",
    avatarBg: "bg-[#9333ea]",
    timeAgo: "2 years ago",
    text: "Very good school..Staff is very supportive.. great teaching style",
  },
  {
    id: "vimal",
    name: "Vimal Rathore",
    initial: "V",
    avatarBg: "bg-[#d97706]",
    timeAgo: "2 years ago",
    text: "School has good environment staff is very caring and highly experienced",
  },
];

function GoogleGIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function GoogleWordmark() {
  return (
    <span
      aria-label="Google"
      className="font-sans font-semibold text-2xl tracking-tight leading-none select-none inline-flex items-baseline"
    >
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

function FiveStars({ sizeClass = "w-5 h-5" }: { sizeClass?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <Star
          key={idx}
          className={`${sizeClass} fill-[#fbbc05] text-[#fbbc05]`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface FacilityCard {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  ctaBg: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

const FACILITY_SLIDES: [FacilityCard, FacilityCard][] = [
  [
    {
      title: "Spacious Classrooms",
      description:
        "Well-designed, child-friendly classrooms conducive to learning and creativity.",
      ctaLabel: "Explore Classrooms",
      ctaHref: "/services",
      ctaBg: "bg-[#7c3aed] hover:bg-[#6d28d9]",
      image: "/images/Spacious%20Classrooms.png",
      imageAlt: "Spacious child-friendly classroom at Eduneev Kids Preschool",
      imagePosition: "object-[center_60%]",
    },
    {
      title: "Outdoor Play Area",
      description:
        "Large, safe outdoor space for physical activities and exploration.",
      ctaLabel: "See Play Area",
      ctaHref: "/services",
      ctaBg: "bg-[#22a922] hover:bg-[#1b8e1b]",
      image: "/images/Outdoor%20Play%20Area.png",
      imageAlt: "Safe outdoor play area at Eduneev Kids Preschool",
      imagePosition: "object-[center_60%]",
    },
  ],
  [
    {
      title: "Transportation",
      description:
        "Safe and reliable transportation services for student convenience.",
      ctaLabel: "Learn About Transport",
      ctaHref: "/contact",
      ctaBg: "bg-[#3f409e] hover:bg-[#2f2f80]",
      image: "/images/Transportation.png",
      imageAlt: "Safe school bus transportation at Eduneev Kids Preschool",
      imagePosition: "object-[center_65%]",
    },
    {
      title: "Library and Reading Room",
      description:
        "A variety of books and educational materials to encourage early literacy.",
      ctaLabel: "Explore Reading Room",
      ctaHref: "/services",
      ctaBg: "bg-[#e11d48] hover:bg-[#be123c]",
      image: "/images/Library%20and%20Reading%20Room.png",
      imageAlt: "Library and reading room at Eduneev Kids Preschool",
      imagePosition: "object-[center_60%]",
    },
  ],
  [
    {
      title: "CCTV Cameras",
      description: "CCTV cameras with real time access.",
      ctaLabel: "Safety & Security",
      ctaHref: "/about",
      ctaBg: "bg-[#0284c7] hover:bg-[#0369a1]",
      image: "/images/CCTV%20Cameras.png",
      imageAlt: "CCTV cameras and campus safety at Eduneev Kids Preschool",
      imagePosition: "object-center",
    },
    {
      title: "Indoor Play Zone",
      description:
        "Indoor play area equipped with age-appropriate toys and activities.",
      ctaLabel: "Discover Play Zone",
      ctaHref: "/services",
      ctaBg: "bg-[#d97706] hover:bg-[#b45309]",
      image: "/images/Indoor%20Play%20Zone.png",
      imageAlt: "Indoor play zone with educational toys at Eduneev Kids Preschool",
      imagePosition: "object-[center_60%]",
    },
  ],
  [
    {
      title: "Field Visits and Tours",
      description:
        "Expanding learning beyond the classroom with educational field trips.",
      ctaLabel: "View Activities",
      ctaHref: "/services",
      ctaBg: "bg-[#059669] hover:bg-[#047857]",
      image: "/images/Field%20Visits%20and%20Tours.png",
      imageAlt: "Educational field visits and tours at Eduneev Kids Preschool",
      imagePosition: "object-[center_60%]",
    },
    {
      title: "Festival Celebration",
      description:
        "At Eduneev Preschool, we celebrate festivals to inspire joy and cultural appreciation in our young learners.",
      ctaLabel: "Join Our Celebrations",
      ctaHref: "/contact",
      ctaBg: "bg-[#9333ea] hover:bg-[#7e22ce]",
      image: "/images/Festival%20Celebration.png",
      imageAlt: "Festival celebrations at Eduneev Kids Preschool",
      imagePosition: "object-[center_65%]",
    },
  ],
];

/**
 * Section 4: Tall forest canopy backdrop (4.png) transitioning smoothly from Section 3,
 * featuring the 2-cards-per-slide School Facilities carousel, Qodo demo video,
 * and the centered "Message from Qodo" statement.
 */
export function ForestShowcaseSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [reviewOffset, setReviewOffset] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});
  const currentPair = FACILITY_SLIDES[slideIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReviewOffset((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setSlideIndex(
      (prev) => (prev - 1 + FACILITY_SLIDES.length) % FACILITY_SLIDES.length
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % FACILITY_SLIDES.length);
  };

  const visibleReviews = [0, 1, 2].map(
    (offset) => GOOGLE_REVIEWS[(reviewOffset + offset) % GOOGLE_REVIEWS.length]
  );

  const handlePrevReview = () => {
    setReviewOffset(
      (prev) => (prev - 1 + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length
    );
  };

  const handleNextReview = () => {
    setReviewOffset((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
  };

  const toggleReviewExpand = (id: string) => {
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-label="School facilities, demo video, and message"
      className="relative w-full overflow-hidden bg-[#14352a]"
    >
      {/* Tall Forest Canopy Background (4.png) covering entire expanded section */}
      <img
        src="/images/4.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      {/* Smooth Top Blend from Section 3 (#17133c) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 sm:h-56 bg-gradient-to-b from-[#17133c] via-[#1b2248]/60 to-transparent z-0"
      />

      {/* Subtle Uniform Readability Tint Over Forest Canopy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0b1f17]/25 z-0"
      />

      {/* School Facilities at Eduneev Kids Preschool (2 Cards Per Slide) */}
      <div className="relative z-10 mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-56px)] max-w-[1380px] pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <p className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#d7df9e]">
            Campus Facilities
          </p>
          <h2 className="font-serif font-medium text-white leading-[0.98] tracking-[-0.02em] text-[clamp(34px,5vw,68px)] mt-2 drop-shadow-[0_4px_24px_rgba(10,24,18,0.45)]">
            School Facilities at Eduneev Kids Preschool
          </h2>
        </div>

        <div className="relative flex items-center justify-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous facilities slide"
            className="hidden sm:inline-flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-5xl items-stretch">
            {currentPair.map((card, cardIdx) => {
              const isLeft = cardIdx === 0;
              return (
                <article
                  key={card.title}
                  className={`group bg-white rounded-[28px] sm:rounded-[34px] p-6 sm:p-8 shadow-[0_24px_60px_rgba(6,18,14,0.35)] flex flex-col justify-between transition-transform duration-300 ${
                    isLeft
                      ? "md:-rotate-2 hover:rotate-0"
                      : "md:rotate-2 hover:rotate-0"
                  }`}
                >
                  <div>
                    {/* Organic Blob Clipped Image */}
                    <div
                      className={`w-full aspect-[16/11] bg-[#f4f0e4] overflow-hidden ${
                        isLeft
                          ? "rounded-[48%_52%_44%_56%/54%_46%_58%_42%]"
                          : "rounded-[54%_46%_56%_44%/46%_54%_42%_58%]"
                      }`}
                    >
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className={`w-full h-full object-cover ${card.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1d1b3a] leading-tight mt-6">
                      {card.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-[#1d1b3a]/75 leading-relaxed mt-2">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.ctaHref}
                    className={`mt-6 inline-flex items-center justify-center w-full py-3 px-5 rounded-full font-sans text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:scale-[1.02] ${card.ctaBg}`}
                  >
                    {card.ctaLabel}
                  </Link>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next facilities slide"
            className="hidden sm:inline-flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6 stroke-[2]" />
          </button>
        </div>

        {/* Mobile Arrow Controls + Slide Dots */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous facilities slide"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Facilities slides">
            {FACILITY_SLIDES.map((_, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show facilities slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-8 bg-[#eef3be]"
                      : "w-2.5 bg-white/40 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next facilities slide"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Google Reviews Section ("What Parents Are Saying") */}
      <div className="relative z-10 mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-56px)] max-w-[1380px] pt-10 sm:pt-16 pb-16 sm:pb-24">
        <div className="rounded-[26px] sm:rounded-[34px] bg-white px-5 py-10 sm:px-10 sm:py-14 shadow-[0_28px_70px_rgba(6,18,14,0.38)]">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-serif font-bold text-[#1d2b3a] text-[clamp(28px,3.6vw,44px)] leading-tight tracking-[-0.01em]">
              What Parents Are Saying
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-10">
            {/* Left Google Rating Summary */}
            <div className="shrink-0 flex flex-col items-center text-center lg:w-52 lg:pt-6">
              <p className="font-sans text-xl font-extrabold tracking-wide text-black">
                EXCELLENT
              </p>
              <div className="mt-2">
                <FiveStars sizeClass="w-6 h-6" />
              </div>
              <p className="font-sans text-xs sm:text-sm text-gray-700 mt-2">
                Based on <span className="font-bold text-black">24 reviews</span>
              </p>
              <div className="mt-2.5">
                <GoogleWordmark />
              </div>
            </div>

            {/* Right 3-Card Review Carousel */}
            <div className="flex-1 w-full flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={handlePrevReview}
                aria-label="Previous parent review"
                className="shrink-0 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {visibleReviews.map((review) => {
                  const isExpanded = Boolean(expandedReviews[review.id]);
                  return (
                    <article
                      key={review.id}
                      className="flex flex-col items-center text-center px-2"
                    >
                      {/* Top Header: Avatar, Name/Date, Google G */}
                      <div className="w-full flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 text-left min-w-0">
                          <span
                            className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-sans font-semibold text-base flex items-center justify-center shrink-0`}
                          >
                            {review.initial}
                          </span>
                          <div className="min-w-0">
                            <p className="font-sans font-bold text-sm text-gray-900 truncate">
                              {review.name}
                            </p>
                            <p className="font-sans text-xs text-gray-500">
                              {review.timeAgo}
                            </p>
                          </div>
                        </div>
                        <GoogleGIcon className="w-5 h-5 shrink-0" />
                      </div>

                      {/* 5 Stars + Verified Badge */}
                      <div className="flex items-center justify-center gap-1.5 mb-2.5">
                        <FiveStars sizeClass="w-4 h-4" />
                        <BadgeCheck
                          className="w-4 h-4 fill-[#4285F4] text-white"
                          aria-label="Verified review"
                        />
                      </div>

                      {/* Review Text */}
                      <p
                        className={`font-sans text-sm text-gray-800 leading-relaxed ${
                          isExpanded ? "" : "line-clamp-4"
                        }`}
                      >
                        {review.text}
                      </p>

                      <button
                        type="button"
                        onClick={() => toggleReviewExpand(review.id)}
                        className="mt-2 font-sans text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextReview}
                aria-label="Next parent review"
                className="shrink-0 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Message from Eduneev */}
      <div className="relative z-10 mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-56px)] max-w-[1380px] pt-10 sm:pt-16 pb-24 sm:pb-32">
        <div className="text-center px-2">
          <p className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#d7df9e]/90 mb-5 sm:mb-6">
            A Message from Eduneev
          </p>
          <blockquote className="font-serif font-normal text-white leading-[1.22] tracking-[-0.01em] text-[clamp(24px,3.6vw,48px)] max-w-4xl mx-auto drop-shadow-[0_3px_18px_rgba(6,18,12,0.55)]">
            “At Eduneev Kids Preschool, every smile, story, and playful
            discovery helps build a joyful foundation for lifelong curiosity,
            confidence, and learning.”
          </blockquote>
          <p className="font-script text-xl sm:text-2xl text-[#eef3be] mt-6 sm:mt-8 drop-shadow-[0_2px_10px_rgba(6,18,12,0.55)]">
            - Message from Eduneev Kids Preschool
          </p>
        </div>
      </div>
    </section>
  );
}
