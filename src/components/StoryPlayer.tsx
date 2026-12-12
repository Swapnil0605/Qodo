"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface StoryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: string;
  accentGradient?: string;
}

interface StoryPlayerProps {
  stories: StoryItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  durationMs?: number;
}

export function StoryPlayer({
  stories,
  activeIndex,
  onIndexChange,
  durationMs = 5000,
}: StoryPlayerProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [progressState, setProgressState] = useState<{
    index: number;
    pct: number;
  }>({ index: activeIndex, pct: 0 });
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);

  const count = stories.length;
  const activeStory = stories[activeIndex] ?? stories[0];
  const progress =
    progressState.index === activeIndex ? progressState.pct : 0;

  const goPrev = () => {
    elapsedRef.current = 0;
    setProgressState({ index: activeIndex, pct: 0 });
    onIndexChange(activeIndex === 0 ? count - 1 : activeIndex - 1);
  };

  const goNext = () => {
    elapsedRef.current = 0;
    setProgressState({ index: activeIndex, pct: 0 });
    onIndexChange((activeIndex + 1) % count);
  };

  const jumpTo = (index: number) => {
    elapsedRef.current = 0;
    setProgressState({ index, pct: 0 });
    onIndexChange(index);
  };

  useEffect(() => {
    elapsedRef.current = 0;
    lastTickRef.current = null;
    if (isPaused || count <= 1) {
      return;
    }

    let frameId: number;

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      const pct = Math.min((elapsedRef.current / durationMs) * 100, 100);
      setProgressState({ index: activeIndex, pct });

      if (elapsedRef.current >= durationMs) {
        elapsedRef.current = 0;
        lastTickRef.current = null;
        onIndexChange((activeIndex + 1) % count);
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [activeIndex, count, durationMs, isPaused, onIndexChange]);

  return (
    <div
      className="relative w-full max-w-[360px] mx-auto aspect-[3/4.35] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 select-none bg-slate-900"
      tabIndex={0}
      role="region"
      aria-label="Qodo Mobile Experience Story Player"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === " ") {
          e.preventDefault();
          setIsPaused((prev) => !prev);
        }
      }}
    >
      {/* Dynamic Studio Backdrop */}
      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          activeStory.accentGradient ??
          "bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950"
        }`}
      />

      {/* Top Segmented Progress Bars + Header */}
      <div className="relative z-20 px-4 pt-4 space-y-3">
        <div className="flex items-center gap-1.5">
          {stories.map((story, idx) => {
            const widthPct =
              idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={`View story ${idx + 1}: ${story.title}`}
                className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden cursor-pointer focus:outline-none"
              >
                <div
                  className="h-full bg-white rounded-full transition-none"
                  style={{ width: `${widthPct}%` }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fd1a20] to-[#0066FF] text-white font-bold text-xs flex items-center justify-center shadow-md ring-2 ring-white/30">
              Q
            </div>
            <div className="leading-tight">
              <p className="text-white text-sm font-semibold">Qodo App</p>
              <p className="text-white/75 text-[11px] font-medium">
                {activeStory.category}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Play stories" : "Pause stories"}
            className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            ) : (
              <Pause className="w-3.5 h-3.5 fill-white" />
            )}
          </button>
        </div>
      </div>

      {/* Story Visual Area (Mockup Image) */}
      <div
        key={activeStory.id}
        className="absolute inset-0 z-10 flex items-center justify-center px-6 pt-16 pb-20 animate-story-enter"
      >
        <img
          src={activeStory.src}
          alt={activeStory.title}
          className="w-full h-full object-contain drop-shadow-2xl pointer-events-none"
        />
      </div>

      {/* Tap Hit Zones (Left / Center / Right) */}
      <div className="absolute inset-0 z-[15] grid grid-cols-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous story"
          className="h-full w-full cursor-pointer focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Resume story" : "Pause story"}
          className="h-full w-full cursor-pointer focus:outline-none"
        />
        <button
          type="button"
          onClick={goNext}
          aria-label="Next story"
          className="h-full w-full cursor-pointer focus:outline-none"
        />
      </div>

      {/* Frosted Left / Right Circular Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous story"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/35 text-white flex items-center justify-center shadow-md transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next story"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/35 text-white flex items-center justify-center shadow-md transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Caption Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent px-5 pt-12 pb-5">
        <div key={`caption-${activeStory.id}`} className="animate-fade-in">
          <h3 className="text-lg font-bold text-white leading-snug">
            {activeStory.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/80 mt-0.5 line-clamp-2">
            {activeStory.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
