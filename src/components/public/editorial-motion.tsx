"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Lightweight IntersectionObserver scroll-reveal primitive.
 * Fully respects `prefers-reduced-motion` and avoids layout shift.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "none";
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const hiddenTransform =
    direction === "up" ? "translate3d(0, 22px, 0)" : "translate3d(0, 0, 0)";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : "0ms",
        transform: visible ? "translate3d(0, 0, 0)" : hiddenTransform,
      }}
      className={cn(
        "ed-reveal transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Animated numeric counter triggered once visible in the viewport.
 */
export function AnimatedCounter({
  target,
  durationMs = 1300,
  suffix = "",
  prefix = "",
}: {
  target: number;
  durationMs?: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = React.useState<number>(target);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    if (reduced) {
      setDisplay(target);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setDisplay(target);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, started, target]);

  React.useEffect(() => {
    if (!started || reduced) return;
    let rafId = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    setDisplay(0);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationMs, reduced, started, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Subtle scroll-linked parallax container for full-bleed hero artwork.
 */
export function ParallaxBackdrop({
  children,
  className,
  intensity = 0.16,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const [offsetY, setOffsetY] = React.useState(0);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduced || typeof window === "undefined") {
      setOffsetY(0);
      return;
    }
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        setOffsetY(y * intensity);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [intensity, reduced]);

  return (
    <div
      style={{
        transform: reduced ? undefined : `translate3d(0, ${offsetY.toFixed(1)}px, 0)`,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </div>
  );
}

/**
 * Cinematic deep-burgundy editorial banner shared by inner public pages.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#1D0C0E] text-[#FAF9F6] pt-28 pb-16 sm:pt-36 sm:pb-20">
      {/* Subtle architectural geometry SVG texture */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <radialGradient id="edBannerGlow" cx="78%" cy="18%" r="55%">
            <stop offset="0%" stopColor="#8C1515" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1D0C0E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="edBannerArc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0B45B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8C1515" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="1440" height="420" fill="url(#edBannerGlow)" />
        {/* Abstract colonnade arches */}
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <path
            key={idx}
            d={`M ${840 + idx * 96} 420 V 180 A 38 38 0 0 1 ${916 + idx * 96} 180 V 420`}
            fill="none"
            stroke="url(#edBannerArc)"
            strokeWidth="1.25"
          />
        ))}
        <line x1="0" y1="340" x2="1440" y2="340" stroke="#E0B45B" strokeOpacity="0.14" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="ed-hero-animate inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E0B45B]">
              <span className="h-px w-8 bg-[#E0B45B]/75" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h1 className="ed-hero-animate ed-hero-delay-1 font-editorial-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12] break-words">
              {title}
            </h1>
            <p className="ed-hero-animate ed-hero-delay-2 max-w-2xl text-base leading-relaxed text-[#E9E2D8] sm:text-lg">
              {description}
            </p>
          </div>
          {actions ? (
            <div className="ed-hero-animate ed-hero-delay-3 flex flex-wrap items-center gap-3 shrink-0">
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
