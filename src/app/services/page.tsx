"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CircleCheckBig,
  ArrowRight,
  Settings,
  Smartphone,
  Headphones,
  Cloud,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StoryPlayer, type StoryItem } from "@/components/StoryPlayer";
import { ModulesBentoShowcase } from "@/components/ModulesBentoShowcase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface MobileStory extends StoryItem {
  description: string;
  highlights: string[];
}

const mobileStories: MobileStory[] = [
  {
    id: "admin-overview",
    src: "/images/mockups/super_portal1.png",
    category: "Admin Portal",
    title: "Live Campus Overview & Quick ERP Actions",
    subtitle: "Real-time students, attendance, fee dues & admissions trends",
    accentGradient: "bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950",
    description:
      "Give principals, directors, and campus heads an instant pulse on institutional health from their phone—combining live metrics, one-tap ERP actions, and monthly enquiry-to-admission charts.",
    highlights: [
      "Live counts for total students, active teachers, attendance & fee dues",
      "Today's fee collection and active homework overview at a glance",
      "One-tap Add Student, Add Teacher, and Collect Fees quick actions",
      "Live Enquiries vs. Admissions monthly trend chart",
    ],
  },
  {
    id: "academic-modules",
    src: "/images/mockups/super_portal.png",
    category: "Admin Portal",
    title: "All Academic Modules in One Hub",
    subtitle: "9 core academic & student tools organized in a clean grid",
    accentGradient: "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900",
    description:
      "Navigate effortlessly across every daily academic workflow—whether managing directories, assigning homework, updating timetables, or reviewing student health records.",
    highlights: [
      "Students Directory & Staff Directory with instant access",
      "Classes, Homework, and Timetable management",
      "Certificates, Student Notes, Health Records & Progress Reports",
      "Unified bottom bar for notices, messaging & reports",
    ],
  },
  {
    id: "preschool-classes",
    src: "/images/mockups/preschool_classes.png",
    category: "Preschools & Daycares",
    title: "Preschool & Daycare Classrooms",
    subtitle: "Playgroup, Nursery, LKG, UKG & Daycare teacher mapping",
    accentGradient: "bg-gradient-to-br from-rose-950 via-slate-900 to-amber-950",
    description:
      "Structure early-childhood classrooms by age group and full-day care programs, with assigned lead educators and quick editing or addition of new batches.",
    highlights: [
      "Age-band organization from Playgroup (1.5–2.5 yrs) through UKG",
      "Dedicated Daycare Full Day Care batch tracking",
      "Clear teacher assignment badge per classroom",
      "Instant edit, delete, and '+' floating create actions",
    ],
  },
  {
    id: "school-classes",
    src: "/images/mockups/school_classes.png",
    category: "K–12 Schools",
    title: "Primary & Secondary School Classes",
    subtitle: "Grade-wise sections and class teacher allocation",
    accentGradient: "bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950",
    description:
      "Organize Grades 1 through 12 into sections, assign class teachers, and keep classroom rosters accurate across the academic year.",
    highlights: [
      "Structured Primary, Middle & High School grade sections",
      "Instant visibility into active classes and assigned teachers",
      "Effortless updates when sections expand or teachers rotate",
    ],
  },
  {
    id: "college-classes",
    src: "/images/mockups/college_classes.png",
    category: "Colleges & Institutes",
    title: "College Departments & Degree Courses",
    subtitle: "B.Tech, B.Sc, B.A., B.Com & MBA course sections",
    accentGradient: "bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950",
    description:
      "Scale effortlessly to higher education with department-wise courses, year/semester tracking, and faculty/professor assignments.",
    highlights: [
      "Supports engineering, science, arts, commerce & management streams",
      "Year-wise course sections with assigned professors",
      "Centralized course creation and roster management",
    ],
  },
  {
    id: "preschool-fees",
    src: "/images/mockups/fee_mangt_preschool.png",
    category: "Fee & Finance",
    title: "Preschool Fee Collection & Dues",
    subtitle: "Filter by Playgroup, Nursery, LKG, UKG & track dues",
    accentGradient: "bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900",
    description:
      "Monitor expected, collected, and pending fee amounts in real time with student search, configurable fee rates, and fast fee assignment.",
    highlights: [
      "Summary cards for Total Expected, Collected, and Pending fees",
      "Quick filter pills by preschool class or admission number",
      "Built-in Rates configuration and one-tap Assign Fee workflow",
    ],
  },
  {
    id: "college-fees",
    src: "/images/mockups/fee_mangt_clg.png",
    category: "Fee & Finance",
    title: "Course-Wise College Fee Management",
    subtitle: "Program filters for B.Tech, B.Sc, B.A. & B.Com",
    accentGradient: "bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950",
    description:
      "Manage higher-education fee slabs across degree programs, locate any student by name or admission number, and track pending balances cleanly.",
    highlights: [
      "Filter collections by B.Tech, B.Sc, B.A., B.Com & more",
      "Instant search by student name or ADM number",
      "Streamlined rate templates and direct student fee assignment",
    ],
  },
  {
    id: "staff-management",
    src: "/images/mockups/staff_mem_add.png",
    category: "Staff & Roles",
    title: "Staff Onboarding & Role Permissions",
    subtitle: "Assign Teacher or School Admin access by department",
    accentGradient: "bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950",
    description:
      "Onboard teaching, administrative, and support staff in seconds with role-based credentials and department tagging.",
    highlights: [
      "Simple modal workflow to add staff with login credentials",
      "Select between TEACHER and SCHOOL_ADMIN roles",
      "Categorize into Teaching, Administration, or Support Staff",
    ],
  },
  {
    id: "student-notes",
    src: "/images/mockups/student_note.png",
    category: "Communication",
    title: "Categorized Student Notes & Parent Sync",
    subtitle: "Share academic, behavior & health remarks in one tap",
    accentGradient: "bg-gradient-to-br from-amber-950 via-slate-900 to-orange-950",
    description:
      "Help teachers log observations across Academic, Behavior, Health, Observation, and General categories—and optionally publish them straight to the parent app feed.",
    highlights: [
      "Tagged note categories for clear student records",
      "One-tap 'Visible to Parent' toggle for instant parent feed sharing",
      "Keeps internal teacher notes separate from parent updates",
    ],
  },
  {
    id: "certificates",
    src: "/images/mockups/certificate.png",
    category: "Records & Compliance",
    title: "Digital Certificate Requests & Issuance",
    subtitle: "Bonafide, Offer Letter & Leaving Certificate workflows",
    accentGradient: "bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900",
    description:
      "Replace manual paper certificate registers with digital requests and reason tracking for Bonafide, Offer Letters, and Leaving Certificates.",
    highlights: [
      "Select student and certificate type in seconds",
      "Capture reason/details (passport, school transfer, etc.)",
      "Track active certificate requests and approvals digitally",
    ],
  },
];

const implementationServices = [
  {
    icon: Cloud,
    title: "Campus Onboarding & Data Migration",
    description:
      "We help import existing student rosters, staff profiles, fee structures, and class schedules smoothly so your team goes live fast.",
  },
  {
    icon: Settings,
    title: "Institution-Specific Configuration",
    description:
      "Whether you operate a daycare, K–12 school, or multi-department college, we tailor workflows, fee slabs, and role permissions to match.",
  },
  {
    icon: Smartphone,
    title: "Seamless Integrations",
    description:
      "Connect WhatsApp, Email, SMS alerts, digital payment workflows, and reporting exports without disrupting your existing tools.",
  },
  {
    icon: Headphones,
    title: "Staff Training & Ongoing Support",
    description:
      "Hands-on onboarding sessions for administrators and teachers, backed by responsive technical support whenever you need help.",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const activeStory = mobileStories[activeStoryIndex] ?? mobileStories[0];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-blue-50/40 to-white">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full bg-blue-50 text-[#0066FF]">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Complete Education Management System for Every Institution
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive cloud-hosted modules, dedicated mobile apps, and
              end-to-end onboarding services designed for preschools, schools, and
              colleges.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Walkthrough Video Section (qodo_video.mp4) */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-12 items-center bg-gradient-to-br from-slate-50 via-white to-blue-50/50 rounded-3xl border border-gray-100 shadow-lg p-6 sm:p-10">
            <div className="space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-red-50 text-[#fd1a20]">
                Software Overview
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                See Qodo&apos;s Admin &amp; PTM Workflow in Action
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Watch how effortlessly administrators and educators schedule
                Parent-Teacher Meetings, coordinate time slots, and manage daily
                campus operations inside the Qodo dashboard.
              </p>
              <ul className="space-y-3">
                {[
                  "Clean, intuitive web dashboard alongside mobile apps",
                  "Streamlined PTM slot scheduling & instant notifications",
                  "Zero learning curve for teachers, faculty & office staff",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CircleCheckBig className="h-5 w-5 text-[#44AA44] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => router.push("/contact")}
                className="bg-[#fd1a20] hover:bg-[#E63333] text-white px-7 py-3 rounded-xl font-semibold"
              >
                Talk to Our Team <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
              <video
                src="/Video/qodo_video.mp4"
                controls
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Qodo Software Overview Video"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Software Modules (4s Sliding Bento Showcase) */}
      <section id="core-modules" className="py-20 md:py-28 bg-[#090b0f]">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-white">
              Core Software Modules
            </h2>
            <p className="text-lg text-slate-300">
              Modular tools built to support daily operations across preschools,
              schools, and colleges.
            </p>
          </div>

          <ModulesBentoShowcase mode="carousel" />
        </div>
      </section>

      {/* Mobile App Screens Interactive Story Showcase */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900">
              Explore the Mobile Experience
            </h2>
            <p className="text-lg text-gray-600">
              Tap through Qodo&apos;s interactive mobile stories—each screen
              updates with its live functional breakdown on the right.
            </p>
          </div>

          <div className="grid lg:grid-cols-[400px_1fr] gap-10 lg:gap-14 items-center bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-3xl border border-gray-100 shadow-lg p-6 sm:p-10">
            {/* Left Side: Story Player */}
            <div className="w-full flex justify-center">
              <StoryPlayer
                stories={mobileStories}
                activeIndex={activeStoryIndex}
                onIndexChange={setActiveStoryIndex}
                durationMs={5000}
              />
            </div>

            {/* Right Side: Dynamically Synced Description */}
            <div className="space-y-8">
              <div
                key={activeStory.id}
                className="space-y-5 animate-fade-in"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-red-50 text-[#fd1a20]">
                    {activeStory.category}
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    Screen {String(activeStoryIndex + 1).padStart(2, "0")} of{" "}
                    {String(mobileStories.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-gray-900 leading-snug">
                  {activeStory.title}
                </h3>

                <p className="text-lg text-gray-600 leading-relaxed">
                  {activeStory.description}
                </p>

                <ul className="space-y-3 pt-1">
                  {activeStory.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CircleCheckBig className="h-5 w-5 text-[#44AA44] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Story Jump Pills */}
              <div className="pt-6 border-t border-gray-200/80 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Jump to a mobile screen
                </p>
                <div className="flex flex-wrap gap-2">
                  {mobileStories.map((story, idx) => {
                    const isCurrent = idx === activeStoryIndex;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => setActiveStoryIndex(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all border ${isCurrent
                          ? "bg-[#fd1a20] text-white border-[#fd1a20] shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-[#fd1a20] hover:text-[#fd1a20]"
                          }`}
                      >
                        {String(idx + 1).padStart(2, "0")}. {story.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-1">
                <Button
                  onClick={() => router.push("/contact")}
                  className="bg-[#0066FF] hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold"
                >
                  Talk to Our Team{" "}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation & Support Services */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container space-y-14">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900">
              Implementation &amp; Campus Support Services
            </h2>
            <p className="text-lg text-gray-600">
              Beyond software—we help your institution configure, migrate,
              train, and scale smoothly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {implementationServices.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="p-8 border border-gray-100 bg-white hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-red-50 text-[#fd1a20] flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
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
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Transform Your Campus?
            </h2>
            <p className="text-xl text-white/90">
              Let&apos;s tailor Qodo for your preschool, school, or college.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push("/contact")}
                className="!bg-white !text-[#fd1a20] hover:!bg-gray-100 font-semibold px-8 py-3 rounded-lg shadow-md"
              >
                Contact Us
              </Button>
              <Link href="/about">
                <Button className="bg-[#0066FF] hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg w-full sm:w-auto">
                  Discover Qodo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
