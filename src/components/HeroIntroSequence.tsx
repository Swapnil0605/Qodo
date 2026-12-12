"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type HeroIntroStage =
  | "loading"
  | "blank"
  | "assembling"
  | "fading"
  | "ready";

type LoadingSubPhase = "warp" | "parting" | "zooming";

interface StarParticle {
  x: number;
  y: number;
  z: number;
  pz: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
  size: number;
}

const STAR_COLORS = [
  "#ffffff",
  "#ffffff",
  "#e0e7ff",
  "#c7d2fe",
  "#a5b4fc",
  "#93c5fd",
  "#fca5a5",
  "#fde047",
  "#86efac",
];

/**
 * Full-viewport 3D glittering starfield warp tunnel rendered on canvas.
 */
function StarfieldWarpCanvas({ accelerated }: { accelerated: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const acceleratedRef = useRef(accelerated);

  useEffect(() => {
    acceleratedRef.current = accelerated;
  }, [accelerated]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const maxDepth = 1000;
    const starCount = 420;

    const createStar = (initialZ?: number): StarParticle => {
      const spread = Math.max(width, height) * 0.52;
      const angle = Math.random() * Math.PI * 2;
      const radius = 24 + Math.random() * spread;
      const z = initialZ ?? 70 + Math.random() * (maxDepth - 140);
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        z,
        pz: initialZ !== undefined ? z : Math.min(maxDepth, z + 28),
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.005 + Math.random() * 0.01,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        size: 1.15 + Math.random() * 2.0,
      };
    };

    const stars: StarParticle[] = Array.from({ length: starCount }, () =>
      createStar()
    );

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = now - startTime;
      const cx = width / 2;
      const cy = height / 2;
      const fov = Math.max(width, height) * 0.85;
      const speed = acceleratedRef.current ? 24 : 11;

      // Dark cosmic tunnel backdrop with subtle trail persistence
      ctx.fillStyle = "rgba(4, 5, 11, 0.45)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;

        if (s.z <= 4) {
          stars[i] = createStar(maxDepth);
          continue;
        }

        const sx = cx + (s.x / s.z) * fov;
        const sy = cy + (s.y / s.z) * fov;
        const px = cx + (s.x / s.pz) * fov;
        const py = cy + (s.y / s.pz) * fov;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          stars[i] = createStar(maxDepth);
          continue;
        }

        const depthFactor = 1 - s.z / maxDepth;
        const twinkle =
          0.5 + 0.5 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.min(1, (0.25 + depthFactor * 1.15) * twinkle);
        const lineWidth = Math.max(0.75, depthFactor * s.size * 1.8);

        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha * 0.9;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        // Glittering star head sparkle
        if (depthFactor > 0.2) {
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = Math.min(1, alpha * 1.2);
          ctx.beginPath();
          ctx.arc(sx, sy, lineWidth * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(drawFrame);
    };

    // Prime deep black background before first frame
    ctx.fillStyle = "#04050b";
    ctx.fillRect(0, 0, width, height);
    animId = window.requestAnimationFrame(drawFrame);

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

const LOAD_LETTERS = [
  { char: "L", color: "#fd1a20", glow: "rgba(253, 26, 32, 0.45)" },
  { char: "O", color: "#1d75ff", glow: "rgba(29, 117, 255, 0.45)" },
  { char: "A", color: "#ffd21f", glow: "rgba(255, 210, 31, 0.45)" },
  { char: "D", color: "#38c152", glow: "rgba(56, 193, 82, 0.45)" },
] as const;

const ING_LETTERS = [
  { char: "I", color: "#fd1a20", glow: "rgba(253, 26, 32, 0.45)" },
  { char: "N", color: "#1d75ff", glow: "rgba(29, 117, 255, 0.45)" },
  { char: "G", color: "#ffd21f", glow: "rgba(255, 210, 31, 0.45)" },
] as const;

interface HeroIntroOverlayProps {
  stage: HeroIntroStage;
  onFinishLoading: () => void;
}

/**
 * Glittering starfield warp tunnel loading overlay with colorful Qodo-palette
 * "LOADING" letters that part between "LOAD" and "ING" as the Hero section
 * zooms forward into view.
 */
export function HeroLoadingOverlay({
  stage,
  onFinishLoading,
}: HeroIntroOverlayProps) {
  const [subPhase, setSubPhase] = useState<LoadingSubPhase>("warp");
  const [closing, setClosing] = useState(false);
  const finishedRef = useRef(false);

  const completeLoading = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setClosing(true);
    window.setTimeout(() => {
      onFinishLoading();
    }, 320);
  }, [onFinishLoading]);

  useEffect(() => {
    if (stage !== "loading") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      const immediateTimer = window.setTimeout(completeLoading, 0);
      return () => window.clearTimeout(immediateTimer);
    }

    const partTimer = window.setTimeout(() => setSubPhase("parting"), 1400);
    const zoomTimer = window.setTimeout(() => setSubPhase("zooming"), 2600);
    const finishTimer = window.setTimeout(completeLoading, 3250);

    return () => {
      window.clearTimeout(partTimer);
      window.clearTimeout(zoomTimer);
      window.clearTimeout(finishTimer);
    };
  }, [stage, completeLoading]);

  if (stage !== "loading") return null;

  const isWarp = subPhase === "warp";
  const isParting = subPhase === "parting";
  const isZooming = subPhase === "zooming";

  return (
    <div
      data-loading-phase={subPhase}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#04050b] overflow-hidden transition-opacity duration-300 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Loading Qodo"
    >
      <StarfieldWarpCanvas accelerated={isParting || isZooming} />

      {/* Subtle dark core vignette so warp streaks emerge cleanly from center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,5,11,0.55)_0%,transparent_48%,rgba(4,5,11,0.35)_100%)]"
      />

      {/* Fullscreen expanding Hero background layer during the final zoom phase */}
      <div
        aria-hidden="true"
        className={`hero-indigo-grid pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isZooming
            ? "opacity-100 scale-100 rounded-none"
            : "opacity-0 scale-[0.22] rounded-3xl"
        }`}
      />

      {/* Split "LOAD" [Hero Portal] "ING" centerpiece */}
      <div className="relative z-10 flex items-center justify-center px-3 w-full max-w-[1440px] select-none">
        {/* Left Half: LOAD */}
        <div
          data-loading-word="load"
          className={`flex items-center font-black tracking-[0.06em] text-3xl sm:text-6xl md:text-7xl lg:text-[84px] leading-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isWarp
              ? "translate-x-0 opacity-100"
              : isParting
              ? "-translate-x-1 sm:-translate-x-5 md:-translate-x-8 opacity-100"
              : "-translate-x-[35vw] opacity-0 scale-110"
          }`}
        >
          {LOAD_LETTERS.map((item, idx) => (
            <span
              key={item.char}
              style={{
                color: item.color,
                textShadow: `0 0 24px ${item.glow}, 0 4px 14px rgba(0,0,0,0.65)`,
                animationDelay: `${idx * 110}ms`,
              }}
              className="inline-block animate-pulse"
            >
              {item.char}
            </span>
          ))}
        </div>

        {/* Center Expanding Hero Portal emerging between LOAD and ING */}
        <div
          data-testid="hero-portal-window"
          className={`relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isWarp
              ? "w-0 h-16 sm:h-28 md:h-36 opacity-0 scale-75 mx-0"
              : isParting
              ? "w-28 sm:w-56 md:w-80 lg:w-[400px] h-20 sm:h-36 md:h-52 lg:h-60 opacity-100 scale-100 mx-2 sm:mx-5 md:mx-7 rounded-xl sm:rounded-2xl border border-white/30 shadow-[0_24px_80px_rgba(37,99,235,0.55)]"
              : "w-36 sm:w-72 md:w-96 opacity-0 scale-150 mx-4"
          }`}
        >
          {/* Miniature live-styled preview of the Qodo Hero Section */}
          <div className="hero-indigo-grid relative w-full h-full flex items-center justify-between px-3 sm:px-6 gap-2 sm:gap-4 overflow-hidden">
            <div className="space-y-1 sm:space-y-2 max-w-[54%]">
              <div className="h-1.5 sm:h-2 w-10 sm:w-16 rounded-full bg-white/30" />
              <p className="text-[7px] sm:text-[11px] md:text-xs font-bold text-white leading-tight">
                The Smart Operating System for Modern Schools.
              </p>
              <div className="flex gap-1 pt-0.5">
                <span className="inline-block h-2 sm:h-3.5 w-7 sm:w-12 rounded bg-[#fd1a20]" />
                <span className="inline-block h-2 sm:h-3.5 w-7 sm:w-12 rounded border border-white/60" />
              </div>
            </div>
            <img
              src="/images/hero%20image.png"
              alt=""
              className="w-[44%] h-[82%] object-contain drop-shadow-xl"
            />
          </div>
        </div>

        {/* Right Half: ING */}
        <div
          data-loading-word="ing"
          className={`flex items-center font-black tracking-[0.06em] text-3xl sm:text-6xl md:text-7xl lg:text-[84px] leading-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isWarp
              ? "translate-x-0 opacity-100"
              : isParting
              ? "translate-x-1 sm:translate-x-5 md:translate-x-8 opacity-100"
              : "translate-x-[35vw] opacity-0 scale-110"
          }`}
        >
          {ING_LETTERS.map((item, idx) => (
            <span
              key={item.char}
              style={{
                color: item.color,
                textShadow: `0 0 24px ${item.glow}, 0 4px 14px rgba(0,0,0,0.65)`,
                animationDelay: `${(idx + 4) * 110}ms`,
              }}
              className="inline-block animate-pulse"
            >
              {item.char}
            </span>
          ))}
        </div>
      </div>

      {/* Preload 3D hero letter images during warp intro */}
      <div className="hidden" aria-hidden="true">
        <img src="/images/hero/Q.png" alt="" />
        <img src="/images/hero/o.png" alt="" />
        <img src="/images/hero/d.png" alt="" />
      </div>

      <button
        type="button"
        onClick={completeLoading}
        className="absolute bottom-6 right-6 z-20 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium backdrop-blur-md border border-white/25 transition-colors cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
}

interface HeroWordmarkStageProps {
  stage: HeroIntroStage;
}

/**
 * Dancing Q-o-d-o letter assembly stage rendered inside the Hero section
 * before revealing the main hero copy and mockup.
 */
export function HeroWordmarkStage({ stage }: HeroWordmarkStageProps) {
  if (stage !== "assembling" && stage !== "fading") return null;

  const isFading = stage === "fading";

  return (
    <div
      className={`absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4 transition-all duration-500 ease-out ${
        isFading ? "opacity-0 scale-95" : "opacity-100 scale-100"
      }`}
      aria-label="Qodo"
    >
      <div className="relative flex items-center justify-center">
        <div className="pointer-events-none absolute -inset-10 rounded-full bg-white/15 blur-3xl" />
        <div className="relative flex items-center justify-center -space-x-4 sm:-space-x-7 md:-space-x-10">
          <img
            src="/images/hero/Q.png"
            alt="Q"
            className="animate-dance-left w-20 h-20 sm:w-32 sm:h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
          />
          <img
            src="/images/hero/o.png"
            alt="o"
            className="animate-dance-top w-20 h-20 sm:w-32 sm:h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
          />
          <img
            src="/images/hero/d.png"
            alt="d"
            className="animate-dance-bottom w-20 h-20 sm:w-32 sm:h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
          />
          <img
            src="/images/hero/o.png"
            alt="o"
            className="animate-dance-right w-20 h-20 sm:w-32 sm:h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </div>
  );
}
