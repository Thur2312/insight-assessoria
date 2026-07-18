"use client";

import { useEffect, useRef } from "react";

type Tone = "light" | "dark";

const TONE_COLORS: Record<Tone, { base: string; gold: string }> = {
  light: { base: "21, 91, 187", gold: "212, 175, 55" },
  dark: { base: "255, 255, 255", gold: "212, 175, 55" },
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
};

const LINK_DISTANCE = 140;
// Lines are batched into a handful of opacity tiers so each frame costs a
// fixed number of stroke() calls instead of one per connected pair —
// that all-pairs draw loop was the actual jank source at ~60 particles
// per canvas x 4 canvases running at once.
const LINK_TIERS = [0.85, 0.6, 0.35, 0.15];

/**
 * Ambient "constellation" backdrop — slow-drifting dots that link when
 * close, echoing the ecosystem/network language used elsewhere on the
 * page. Lives inside a section's own decorative layer (same stacking
 * spot as its blob glows), so no fixed positioning or z-index juggling
 * against the section-stack z-indices is needed.
 */
export default function ParticleField({
  tone = "light",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const colors = TONE_COLORS[tone];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let animating = false;
    let inView = false;
    let resizeTimeout: ReturnType<typeof setTimeout>;

    function seed() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer, larger, brighter particles: lighter on the CPU per frame
      // while reading as a more noticeable effect, not less.
      const count = Math.min(34, Math.round((width * height) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.6 + 1.1,
        gold: Math.random() < 0.16,
      }));
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);

      // Bucket every connected pair into a fixed opacity tier, then
      // stroke each tier's segments as a single path.
      const tierPaths: Path2D[] = LINK_TIERS.map(() => new Path2D());
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DISTANCE) {
            const strength = 1 - dist / LINK_DISTANCE;
            const tier = Math.min(
              LINK_TIERS.length - 1,
              Math.floor((1 - strength) * LINK_TIERS.length)
            );
            tierPaths[tier].moveTo(p.x, p.y);
            tierPaths[tier].lineTo(q.x, q.y);
          }
        }
      }
      ctx!.lineWidth = 1;
      LINK_TIERS.forEach((opacity, tier) => {
        ctx!.strokeStyle = `rgba(${colors.base}, ${opacity * 0.22})`;
        ctx!.stroke(tierPaths[tier]);
      });

      // One fill pass per particle color instead of one per particle.
      const basePath = new Path2D();
      const goldPath = new Path2D();
      for (const p of particles) {
        const path = p.gold ? goldPath : basePath;
        path.moveTo(p.x + p.r, p.y);
        path.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx!.fillStyle = `rgba(${colors.base}, 0.55)`;
      ctx!.fill(basePath);
      ctx!.fillStyle = `rgba(${colors.gold}, 0.75)`;
      ctx!.fill(goldPath);
    }

    function step() {
      if (!animating) return;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    function play() {
      if (animating || reduceMotion || !inView) return;
      animating = true;
      frame = requestAnimationFrame(step);
    }

    function pause() {
      animating = false;
      cancelAnimationFrame(frame);
    }

    seed();
    draw();

    // Only spend CPU animating the section that's actually on screen —
    // with up to four of these mounted at once, animating all of them
    // simultaneously regardless of scroll position was the real cost.
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) play();
        else pause();
      },
      { rootMargin: "200px 0px" }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        seed();
        draw();
      }, 150);
    });
    resizeObserver.observe(container);

    function handleVisibility() {
      if (document.visibilityState === "visible") play();
      else pause();
    }
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      pause();
      clearTimeout(resizeTimeout);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none ${className}`}
    />
  );
}
