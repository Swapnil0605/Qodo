"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { MentalEdgeHero } from "@/components/MentalEdgeHero";
import { NeedsSection } from "@/components/NeedsSection";
import { InstitutionSegmentsGrid } from "@/components/InstitutionSegmentsGrid";
import { ModulesBentoShowcase } from "@/components/ModulesBentoShowcase";
import { ScrollReveal, ScrollTextReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";

const collaborationBenefits = [
  "Reduce manual administrative workload across departments",
  "Connect administrators, teachers, students and parents in real time",
  "Track academic progress, attendance and fee status with precision",
  "Scale seamlessly from a single preschool to multi-campus colleges",
];

const heroTickerItems = [
  { label: "CLOUD CAMPUS ERP", color: "text-[#0066FF]" },
  { label: "SMART ADMISSIONS", color: "text-[#fd1a20]" },
  { label: "FEE AUTOMATION", color: "text-[#44AA44]" },
  { label: "LIVE ATTENDANCE", color: "text-[#F59E0B]" },
  { label: "PTM SCHEDULING", color: "text-[#6366F1]" },
  { label: "DIGITAL CERTIFICATES", color: "text-[#0066FF]" },
  { label: "STUDENT NOTES", color: "text-[#fd1a20]" },
  { label: "TEACHER & PARENT APPS", color: "text-[#44AA44]" },
  { label: "COURSE MANAGEMENT", color: "text-[#F59E0B]" },
  { label: "REAL-TIME ANALYTICS", color: "text-[#6366F1]" },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f7f3ea]">
      {/* Section 1: Full-Screen Parallax Hero with Integrated Navbar & Floating Pill */}
      <MentalEdgeHero />

      {/* Section 2: "what is it that you need?" Sunset Canyon + Horizontal Card Track */}
      <NeedsSection />

      {/* Horizontal Marquee Ticker Strip */}
      <div
        aria-label="Qodo core capabilities ticker"
        className="w-full bg-white border-y border-gray-100 py-3.5 overflow-hidden"
      >
        <div className="marquee-mask w-full overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center shrink-0"
              >
                {heroTickerItems.map((item) => (
                  <div
                    key={`${dupIdx}-${item.label}`}
                    className="flex items-center gap-6 px-4 shrink-0"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className={`w-3 h-3 shrink-0 ${item.color}`}
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
                    </svg>
                    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Qodo For — Preschools, Schools & Colleges */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollTextReveal
              text="Qodo For"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8"
            />

            <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
              {/* Preschools */}
              <ScrollReveal variant="fade-up" delayMs={60}>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("segment-card-preschool")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="group flex flex-col items-center gap-3 text-gray-700 hover:text-[#1D63B8] transition-colors focus:outline-none"
                >
                  <div className="transition-transform duration-200 group-hover:-translate-y-1">
                    <svg
                      viewBox="0 0 64 64"
                      className="w-16 h-16 text-[#2563EB]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 22L32 10L54 22" />
                      <path d="M14 24L32 14L50 24" />
                      <rect x="14" y="24" width="36" height="30" rx="2" />
                      <rect x="21" y="38" width="10" height="10" rx="1.5" />
                      <rect x="33" y="38" width="10" height="10" rx="1.5" />
                      <rect x="27" y="28" width="10" height="10" rx="1.5" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base font-medium">
                    Preschools
                  </span>
                </button>
              </ScrollReveal>

              {/* Schools */}
              <ScrollReveal variant="fade-up" delayMs={160}>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("segment-card-school")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="group flex flex-col items-center gap-3 text-gray-700 hover:text-[#1D63B8] transition-colors focus:outline-none"
                >
                  <div className="transition-transform duration-200 group-hover:-translate-y-1">
                    <svg
                      viewBox="0 0 64 64"
                      className="w-16 h-16 text-[#2563EB]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 22L32 10L54 22" />
                      <path d="M14 24L32 14L50 24" />
                      <rect x="14" y="24" width="36" height="30" rx="2" />
                      <path d="M32 31V47" strokeDasharray="2 2" />
                      <path d="M20 30H29C30.7 30 32 31.3 32 33V47C32 45.8 30.7 45 29 45H20V30Z" />
                      <path d="M44 30H35C33.3 30 32 31.3 32 33V47C32 45.8 33.3 45 35 45H44V30Z" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base font-medium">
                    Schools
                  </span>
                </button>
              </ScrollReveal>

              {/* Colleges */}
              <ScrollReveal variant="fade-up" delayMs={260}>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("segment-card-college")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="group flex flex-col items-center gap-3 text-gray-700 hover:text-[#1D63B8] transition-colors focus:outline-none"
                >
                  <div className="transition-transform duration-200 group-hover:-translate-y-1">
                    <svg
                      viewBox="0 0 64 64"
                      className="w-16 h-16 text-[#2563EB]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 22L32 10L54 22" />
                      <path d="M14 24L32 14L50 24" />
                      <rect x="14" y="24" width="36" height="30" rx="2" />
                      <path d="M32 30L45 36L32 42L19 36L32 30Z" />
                      <path d="M24 38.5V44C24 46 27.6 47.5 32 47.5C36.4 47.5 40 46 40 44V38.5" />
                      <path d="M21 37V45" />
                      <circle cx="21" cy="46.5" r="1.2" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base font-medium">
                    Colleges
                  </span>
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Every Institution - Sticky Headline + Zig-Zag Scrolling Cards */}
      <section
        id="institution-segments"
        className="relative bg-black text-white border-b border-white/10"
      >
        <InstitutionSegmentsGrid />
      </section>

      {/* Software Overview Video Section (qodo_video.mp4) */}
      <section className="py-20 md:py-28 bg-slate-50 border-b border-gray-100">
        <div className="container space-y-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ScrollReveal variant="fade-up">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full bg-red-50 text-[#fd1a20]">
                Software Overview
              </span>
            </ScrollReveal>
            <ScrollTextReveal
              text="See Qodo Software in Action"
              baseDelayMs={80}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            />
            <ScrollReveal variant="split-blur" delayMs={180}>
              <p className="text-xl text-gray-600">
                Watch how Qodo brings admissions, scheduling, parent-teacher
                coordination and daily campus operations together in one place.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="zoom-in" delayMs={220}>
            <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-gray-200/80 shadow-xl p-3 sm:p-5">
              <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950">
                <video
                  src="/Video/qodo_video.mp4"
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Qodo Education Management Software Overview Video"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Software Capabilities (White Bento Showcase - 3 Featured Cards) */}
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <ScrollTextReveal
              text="Everything You Need to Succeed"
              className="text-4xl md:text-5xl font-bold text-gray-900"
            />
            <ScrollReveal variant="split-blur" delayMs={160}>
              <p className="text-xl text-gray-600">
                Spend less time on paperwork and manual coordination. Qodo
                handles your campus operations end to end.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fade-up" delayMs={200}>
            <ModulesBentoShowcase mode="home" theme="light" />
          </ScrollReveal>
        </div>
      </section>


      {/*
  Stronger Connections Section
  Temporarily disabled
*/}

      {/*
<section className="py-20 md:py-28 bg-gradient-to-r from-purple-50 to-pink-50 relative overflow-hidden">
  <div className="container grid md:grid-cols-2 gap-12 items-center">
    <div className="space-y-8">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
        Stronger connections. Smarter campuses.
      </h2>
      <p className="text-xl text-gray-600 leading-relaxed">
        Qodo brings administrators, teachers, faculty, parents, and
        students together on one connected platform—eliminating
        communication gaps and manual registers.
      </p>
      <ul className="space-y-4">
        {collaborationBenefits.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <CircleCheckBig className="h-6 w-6 text-[#44AA44] flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 font-medium">{item}</span>
          </li>
        ))}
      </ul>
      <Button
        size="lg"
        onClick={() => router.push("/services")}
        className="bg-[#fd1a20] hover:bg-[#E63333] text-white text-lg px-8 py-6 rounded-xl transition-all hover:shadow-lg"
      >
        See How It Works <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
    <div className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-lg">
      <img
        src="/images/qodo-cta-illustration.webp"
        alt="Educator and parent collaboration with Qodo"
        className="w-full h-full object-cover"
      />
    </div>
  </div>
  <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full opacity-10 blur-3xl -mr-48 -mt-48" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full opacity-10 blur-3xl -ml-48 -mb-48" />
</section>
*/}


      {/* Mobile Apps Highlight Strip */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal
              variant="fade-left"
              className="flex items-center justify-center bg-white"
            >
              <img
                src="/images/report-450x395.webp"
                alt="Qodo mobile campus management reports and analytics"
                className="w-full max-w-[440px] h-auto object-contain"
              />
            </ScrollReveal>
            <div className="space-y-6">
              <ScrollReveal variant="fade-right">
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#0066FF]">
                  Mobile-First Experience
                </span>
              </ScrollReveal>
              <ScrollTextReveal
                text="Manage Your Institution From Anywhere"
                baseDelayMs={80}
                className="text-4xl font-bold text-gray-900"
              />
              <ScrollReveal variant="split-blur" delayMs={180}>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From adding staff and publishing student observation notes to
                  issuing digital bonafide and leaving certificates, Qodo puts
                  complete campus control in your pocket.
                </p>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delayMs={260}>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link href="/services" className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto !h-12 px-7 !py-0 bg-[#0066FF] hover:bg-blue-700 text-white text-base font-semibold rounded-xl">
                      View All Mobile Screens
                    </Button>
                  </Link>
                  <Link href="/about" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto !h-12 px-7 !py-0 rounded-xl text-base font-semibold border-gray-300 text-gray-800 hover:border-[#fd1a20]"
                    >
                      About Qodo
                    </Button>
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient CTA Banner with Hero.webm Background */}
      <section className="py-20 md:py-28 bg-gray-900 relative overflow-hidden">
        <video
          src="/Video/Hero.webm"
          poster="/images/qodo-hero-bg.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fd1a20]/75 via-slate-950/70 to-[#0066FF]/75" />
        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <ScrollTextReveal
              text="Ready to Transform Your Institution?"
              className="text-4xl md:text-5xl font-bold text-white"
            />
            <ScrollReveal variant="split-blur" delayMs={160}>
              <p className="text-xl text-white/90">
                Connect with our team to discuss how Qodo supports your
                preschool, school, or college.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="zoom-in" delayMs={240}>
              <div className="pt-2 flex justify-center">
                <Button
                  size="lg"
                  onClick={() => router.push("/contact")}
                  className="!h-12 px-8 !py-0 !bg-white !text-[#fd1a20] hover:!bg-gray-100 font-semibold text-base rounded-xl shadow-lg transition-all hover:scale-105"
                >
                  Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
