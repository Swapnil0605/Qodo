import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const FOOTER_NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Programs" },
  { href: "/", label: "Home" },
  { href: "/contact", label: "Apply for Admission" },
] as const;

export function Footer() {
  return (
    <footer className="relative w-full bg-[#f7f3ea] pt-16 sm:pt-24 overflow-visible">
      {/* Subtle Top Dashed Stitch Line in Cream Band */}
      <div
        aria-hidden="true"
        className="w-full border-t border-dashed border-[#3f409e]/20 mb-4 sm:mb-6"
      />

      {/* Wavy Top Edge + Giraffe Peeking Over */}
      <div className="relative w-full">
        {/* Organic Wavy Hill SVG */}
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-12 sm:h-20 lg:h-24 text-[#2a2468]"
        >
          <path
            fill="currentColor"
            d="M0,48 C220,10 420,88 720,46 C1020,4 1240,76 1440,38 L1440,110 L0,110 Z"
          />
        </svg>

        {/* Main Deep Indigo Footer Body */}
        <div className="relative bg-[#2a2468] text-white pt-6 sm:pt-8 pb-12 sm:pb-16">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-10 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr_0.9fr_180px] lg:grid-cols-[1fr_1.2fr_0.9fr_240px] gap-10 lg:gap-12 items-start">
              {/* Column 1: Brand Logo & Circular Social/Contact Icons */}
              <div className="flex flex-col items-start gap-5 md:pr-8 md:border-r md:border-dashed md:border-white/20">
                <Link
                  href="/"
                  className="inline-flex items-center rounded-2xl bg-[#f7f3ea] px-4 py-2.5 shadow-md hover:opacity-95 transition-opacity"
                >
                  <img
                    src="/images/logo.png"
                    alt="Eduneev Kids Preschool Logo"
                    className="h-11 sm:h-12 w-auto object-contain"
                  />
                </Link>

                <p className="font-sans text-xs sm:text-sm text-white/75 leading-relaxed max-w-xs">
                  Where Every Child Plays to Learn! Nurturing curious young
                  minds in a safe, joyful, and homelike environment.
                </p>

                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="tel:+919889883033"
                    aria-label="Call Eduneev Kids Preschool"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#2a2468] hover:scale-105 transition-transform shadow-sm"
                  >
                    <Phone className="w-4 h-4 stroke-[2.2]" />
                  </a>
                  <a
                    href="mailto:hello@eduneevkids.in"
                    aria-label="Email Eduneev Kids Preschool"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#2a2468] hover:scale-105 transition-transform shadow-sm"
                  >
                    <Mail className="w-4 h-4 stroke-[2.2]" />
                  </a>
                  <Link
                    href="/contact"
                    aria-label="Visit Eduneev Kids Preschool"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#2a2468] hover:scale-105 transition-transform shadow-sm"
                  >
                    <MapPin className="w-4 h-4 stroke-[2.2]" />
                  </Link>
                </div>
              </div>

              {/* Column 2: Contact Info ("Let's get to know each other!") */}
              <div className="space-y-4">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-[-0.01em]">
                  Let&apos;s get to know each other!
                </h3>

                <ul className="space-y-3.5 text-sm font-sans text-white/90">
                  <li className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#e8a849] text-[#1e1950] shrink-0">
                      <Phone className="w-3.5 h-3.5 stroke-[2.4]" />
                    </span>
                    <a
                      href="tel:+919889883033"
                      className="hover:text-[#eef3be] transition-colors"
                    >
                      +91 98898 83033
                    </a>
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#e8a849] text-[#1e1950] shrink-0">
                      <Mail className="w-3.5 h-3.5 stroke-[2.4]" />
                    </span>
                    <a
                      href="mailto:hello@eduneevkids.in"
                      className="hover:text-[#eef3be] transition-colors"
                    >
                      hello@eduneevkids.in
                    </a>
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#e8a849] text-[#1e1950] shrink-0">
                      <MapPin className="w-3.5 h-3.5 stroke-[2.4]" />
                    </span>
                    <span>Pune, Maharashtra, India</span>
                  </li>
                </ul>
              </div>

              {/* Column 3: Dashed-Underline Navigation Links */}
              <nav aria-label="Footer navigation" className="w-full max-w-[220px]">
                <ul className="divide-y divide-dashed divide-white/20">
                  {FOOTER_NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-2.5 font-sans text-sm text-white/85 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Column 4: Reserved Space for Giraffe Illustration */}
              <div className="hidden md:block" aria-hidden="true" />
            </div>
          </div>

          {/* Bottom Subtle Dashed Stitch Line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-3 border-b border-dashed border-white/15 pointer-events-none"
          />
        </div>

        {/* Giraffe Illustration Peeking Over the Wavy Top Edge */}
        <img
          src="/images/footer_image.png"
          alt="Friendly giraffe mascot at Eduneev Kids Preschool"
          className="pointer-events-none select-none hidden md:block absolute right-4 lg:right-14 bottom-0 h-[270px] lg:h-[330px] w-auto object-contain z-20"
        />
      </div>

      {/* Bottom Copyright Strip */}
      <div className="w-full bg-[#1e1950] py-4 px-5 text-center">
        <p className="font-sans text-xs sm:text-sm text-white/75">
          © 2026 Eduneev Kids Preschool. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
