"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CircleCheckBig,
  GraduationCap,
  School,
  Building2,
  ShieldCheck,
  Sparkles,
  Users,
  Layers,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const institutionPillars = [
  {
    icon: GraduationCap,
    title: "Preschools & Daycares",
    description:
      "Playgroups, Nursery, LKG, UKG, and full-day care centers with daily notes, safe pickup tracking, and fee automation.",
    bg: "bg-red-50",
    color: "text-[#fd1a20]",
  },
  {
    icon: School,
    title: "K–12 Schools",
    description:
      "Primary, middle, and senior secondary schools managing classes, homework, timetables, attendance, and parent communication.",
    bg: "bg-blue-50",
    color: "text-[#0066FF]",
  },
  {
    icon: Building2,
    title: "Colleges & Institutes",
    description:
      "Undergraduate, postgraduate, and professional colleges organizing departments, courses, faculty, and fee analytics.",
    bg: "bg-green-50",
    color: "text-[#44AA44]",
  },
];

const values = [
  {
    icon: Layers,
    title: "Connected Education Management System",
    description:
      "Replace disconnected spreadsheets and registers with a single cloud-based system connecting admissions, academics, finance, and communication.",
  },
  {
    icon: Users,
    title: "Built Around Educators & Families",
    description:
      "Clean mobile-first interfaces make daily tasks effortless for principals, teachers, faculty, parents, and students alike.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable, Secure & Role-Based",
    description:
      "Granular permissions ensure super admins, department heads, teachers, and staff see exactly the tools and data they need.",
  },
  {
    icon: Sparkles,
    title: "Dedicated Onboarding & Support",
    description:
      "From initial institution setup and staff training to ongoing technical assistance, our team partners with you at every step.",
  },
];

const problemSolution = [
  {
    problem: "Manual Paperwork & Registers",
    solution:
      "Digital admissions, instant attendance, and automated receipts cut routine admin hours dramatically.",
  },
  {
    problem: "Disconnected Communication Channels",
    solution:
      "Real-time notes, announcements, homework, and PTM scheduling keep every parent and student informed.",
  },
  {
    problem: "Limited Operational Visibility",
    solution:
      "Live dashboards surface enquiries, admissions trends, fee collections, and attendance at a glance.",
  },
  {
    problem: "Fragmented Tools Across Campuses",
    solution:
      "One scalable architecture adapts smoothly whether you run a single preschool or multiple school & college branches.",
  },
];

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-blue-50/40 to-white">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full bg-red-50 text-[#fd1a20]">
              About Qodo
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Modernizing Education Operations at Every Level
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Qodo is an education management software company built to empower
              preschools, schools, and colleges with connected, reliable
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Portal Preview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Complete Education Management Software—From First Steps to Higher Education
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Managing an educational institution requires constant coordination
              between administrators, teaching staff, students, and families.
              Traditional manual workflows create delays, communication gaps,
              and limited visibility.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Qodo solves this by bringing admissions, class and course
              management, attendance, fee collection, student notes, digital
              certificates, and real-time mobile apps together into one clean,
              cloud-based system.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Centralized student, staff & academic directories",
                "Real-time fee expected vs. collected tracking",
                "Dedicated mobile workflows for admins, teachers & parents",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CircleCheckBig className="h-5 w-5 text-[#44AA44] flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-6 items-center justify-items-center bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-3xl p-6 sm:p-8 border border-gray-100">
            <img
              src="/images/mockups/super_portal.png"
              alt="Qodo Super Portal Academic Modules"
              className="w-full max-w-[220px] h-auto drop-shadow-xl"
            />
            <img
              src="/images/mockups/super_menu.png"
              alt="Qodo Admin Portal Menu"
              className="w-full max-w-[220px] h-auto drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container space-y-14">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900">
              Institutions We Serve
            </h2>
            <p className="text-lg text-gray-600">
              Purpose-built configurations that adapt to how your institution
              teaches, communicates, and operates.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {institutionPillars.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="p-8 border border-gray-100 hover:shadow-lg transition-all"
                >
                  <div
                    className={`${item.bg} ${item.color} w-14 h-14 rounded-xl flex items-center justify-center mb-5`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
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

      {/* Problem -> Solution */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container space-y-14">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900">
              From Administrative Friction to Effortless Clarity
            </h2>
            <p className="text-lg text-gray-600">
              How Qodo transforms everyday institutional bottlenecks into
              streamlined digital workflows.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {problemSolution.map((item) => (
              <Card
                key={item.problem}
                className="p-8 border border-gray-100 hover:shadow-md transition-all"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#fd1a20] mb-2">
                  Challenge: {item.problem}
                </p>
                <p className="text-gray-700 leading-relaxed font-medium">
                  {item.solution}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container space-y-14">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900">
              Why Institutions Choose Qodo
            </h2>
            <p className="text-lg text-gray-600">
              Designed for reliability, ease of adoption, and long-term growth.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="p-8 border border-gray-100 bg-white hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-50 text-[#0066FF] flex items-center justify-center mb-4">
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
              Partner With Qodo for Your Campus
            </h2>
            <p className="text-xl text-white/90">
              Discover how Qodo simplifies daily operations for your preschool,
              school, or college.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push("/contact")}
                className="!bg-white !text-[#fd1a20] hover:!bg-gray-100 font-semibold px-8 py-3 rounded-lg shadow-md"
              >
                Contact Us <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link href="/services">
                <Button className="bg-[#0066FF] hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg w-full sm:w-auto">
                  Explore Our Services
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
