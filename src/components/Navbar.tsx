"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface NavbarProps {
  variant?: "hero-inline" | "page";
  floatingVisible?: boolean;
}

const emptySubscribe = () => () => {};

export function Navbar({ variant = "page", floatingVisible }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (variant !== "hero-inline" || floatingVisible !== undefined) return;

    const handleScroll = () => {
      const triggerY = window.innerHeight * 0.85;
      setShowFloating(window.scrollY > triggerY);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant, floatingVisible]);

  const isHeroInline = variant === "hero-inline";
  const effectiveShowFloating =
    floatingVisible !== undefined ? floatingVisible : showFloating;
  const hideInlineBar = isHeroInline && effectiveShowFloating;

  const renderBrand = (compact: boolean) => (
    <Link
      href="/"
      className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
    >
      <img
        src="/images/logo.png"
        alt="Eduneev Kids Preschool Logo"
        className={`w-auto object-contain ${
          compact ? "h-10 sm:h-12" : "h-11 sm:h-14 lg:h-[64px]"
        }`}
      />
    </Link>
  );

  const renderLinks = (darkInk: boolean) => (
    <div className="hidden md:flex items-center justify-center gap-7 lg:gap-10">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`font-sans text-[17px] lg:text-[18px] font-medium tracking-[0.01em] transition-opacity ${
              darkInk
                ? isActive
                  ? "text-[#1d1b3a] font-semibold opacity-100 underline underline-offset-4 decoration-[#3f409e]/45"
                  : "text-[#1d1b3a]/80 hover:text-[#3f409e]"
                : isActive
                ? "text-white opacity-100 underline underline-offset-4 decoration-white/60"
                : "text-white/90 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );

  const renderCTA = (floatingStyle: boolean) => (
    <button
      type="button"
      onClick={() => router.push("/contact")}
      className={`inline-flex items-center gap-1.5 font-script text-[22px] sm:text-[26px] font-semibold leading-none transition-all duration-300 cursor-pointer bg-[#3f409e] text-white hover:bg-[#2f2f80] shadow-sm ${
        floatingStyle
          ? "px-5 py-2 rounded-full"
          : "px-4 sm:px-6 py-2 sm:py-2.5 rounded-[6px]"
      }`}
    >
      <span>Contact Us</span>
      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
    </button>
  );

  const renderMobileDrawer = (positionClass: string) =>
    mobileOpen ? (
      <div
        className={`md:hidden ${positionClass} z-50 rounded-2xl p-5 shadow-2xl border bg-[#f7f3ea] border-[#1d1b3a]/15 text-[#1d1b3a]`}
      >
        <div className="flex flex-col gap-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 px-3 rounded-lg font-sans text-base font-medium ${
                  isActive
                    ? "bg-[#3f409e]/10 text-[#3f409e] font-semibold"
                    : "text-[#1d1b3a] hover:bg-[#3f409e]/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    ) : null;

  const floatingPill = isHeroInline ? (
    <div
      aria-hidden={!effectiveShowFloating}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] sm:w-[calc(100%-56px)] max-w-[1380px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        effectiveShowFloating
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-4 pointer-events-none"
      }`}
    >
      <div className="w-full rounded-full bg-[#f7f3ea]/90 backdrop-blur-md border border-[#1d1b3a]/12 shadow-[0_14px_40px_rgba(29,27,58,0.14)] px-5 sm:px-8 h-16 sm:h-[72px] grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center">
        <div className="justify-self-start">{renderBrand(true)}</div>
        {renderLinks(true)}
        <div className="justify-self-end flex items-center gap-2">
          {renderCTA(true)}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-full text-[#3f409e] hover:bg-[#3f409e]/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      {effectiveShowFloating && renderMobileDrawer("mt-2")}
    </div>
  ) : null;

  return (
    <>
      {/* Inline Top Header (Inside Hero or Top of Subpages) */}
      <header
        className={
          isHeroInline
            ? "relative z-30 w-full px-5 sm:px-10 lg:px-14 h-24 sm:h-28 lg:h-[120px] grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center"
            : "sticky top-0 z-40 w-full bg-[#f7f3ea]/90 backdrop-blur-md border-b border-[#1d1b3a]/10"
        }
      >
        <div
          className={
            isHeroInline
              ? "contents"
              : "w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 h-20 sm:h-24 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center"
          }
        >
          <div
            className={`justify-self-start transition-opacity duration-300 ${
              hideInlineBar ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {renderBrand(!isHeroInline)}
          </div>

          <div
            className={`transition-opacity duration-300 ${
              hideInlineBar ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {renderLinks(true)}
          </div>

          <div
            className={`justify-self-end flex items-center gap-2 sm:gap-3 transition-opacity duration-300 ${
              hideInlineBar ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {isHeroInline ? (
              renderCTA(false)
            ) : (
              <button
                type="button"
                onClick={() => router.push("/contact")}
                className="inline-flex items-center gap-1.5 font-script text-[22px] sm:text-[25px] font-semibold leading-none bg-[#3f409e] text-white hover:bg-[#2f2f80] px-4 sm:px-6 py-2 rounded-[6px] shadow-sm transition-all cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden p-2 rounded-lg text-[#1d1b3a] hover:bg-[#3f409e]/10 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {!hideInlineBar &&
          renderMobileDrawer("absolute inset-x-4 top-[calc(100%-8px)]")}
      </header>

      {/* Scrolled Floating Frosted-Glass Pill Navbar (portaled to body so sticky sections never cover it) */}
      {isClient && floatingPill ? createPortal(floatingPill, document.body) : null}
    </>
  );
}
