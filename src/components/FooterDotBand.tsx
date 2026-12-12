"use client";

import { useEffect, useRef } from "react";

export function FooterDotBand() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({
    x: -999,
    y: -999,
    targetX: -999,
    targetY: -999,
    active: false,
    strength: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const p = pointerRef.current;

      // Smoothly ease spotlight position and hover intensity
      const targetStrength = p.active ? 1 : 0;
      p.strength += (targetStrength - p.strength) * 0.1;
      if (p.targetX >= 0) {
        if (p.x < 0) {
          p.x = p.targetX;
          p.y = p.targetY;
        } else {
          p.x += (p.targetX - p.x) * 0.16;
          p.y += (p.targetY - p.y) * 0.16;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const spacing = 6;
      const baseRadius = 1.55;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 1;
      const driftX = prefersReducedMotion ? 0 : (t * 14) % spacing;

      const hoverDim = 1 - p.strength * 0.55;
      const spotlightRadius = 175;

      for (let row = 0; row < rows; row++) {
        const y = row * spacing + 3;
        for (let col = -1; col < cols; col++) {
          const x = col * spacing + driftX;

          // Continuous gentle traveling blue wave across the dot matrix
          const wave =
            0.5 +
            0.5 *
              Math.sin(
                (col * 0.18 - t * 1.9) + Math.cos(row * 0.24 + t * 1.1) * 1.4
              );

          let alpha = (0.22 + wave * 0.42) * hoverDim;
          let r = 14 + wave * 12;
          let g = 105 + wave * 48;
          let b = 175 + wave * 55;
          let radius = baseRadius;

          if (p.strength > 0.01 && p.x >= 0) {
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < spotlightRadius) {
              const falloff = Math.pow(1 - dist / spotlightRadius, 1.85);
              const boost = falloff * p.strength;
              alpha = Math.min(1, alpha + boost * 0.82);
              r = r + (92 - r) * boost;
              g = g + (195 - g) * boost;
              b = b + (255 - b) * boost;
              radius = baseRadius + boost * 0.65;
            }
          }

          ctx.fillStyle = `rgba(${Math.round(r)}, ${Math.round(
            g
          )}, ${Math.round(b)}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion || p.strength > 0.01) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.targetX = e.clientX - rect.left;
    pointerRef.current.targetY = e.clientY - rect.top;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Qodo interactive dot matrix showcase"
      className="relative h-44 sm:h-52 md:h-60 w-full overflow-hidden bg-[#070a0d] border-t border-white/10 select-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
      />

      {/* Giant Qodo Wordmark in dark relief over the moving blue dot matrix */}
      <div className="container relative z-10 h-full flex items-end pb-1 sm:pb-2 pointer-events-none">
        <span
          style={{ fontFamily: "var(--font-poppins), Poppins, sans-serif" }}
          className="font-bold tracking-tight leading-[0.82] text-[#05070a]/90 text-[96px] sm:text-[148px] md:text-[192px] lg:text-[220px]"
        >
          Qodo
        </span>
      </div>
    </div>
  );
}
