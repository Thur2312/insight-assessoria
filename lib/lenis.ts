"use client";

import { useEffect, type MouseEvent } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    activeLenis = lenis;

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      activeLenis = null;
    };
  }, []);
}

const EASE_OUT_QUART = (t: number) => 1 - Math.pow(1 - t, 4);
const NAVBAR_OFFSET = -120;

/** Ease-scrolls to an in-page anchor (or the top, for "#") instead of the
 * browser's instant jump. Falls back to native smooth scroll if Lenis
 * hasn't mounted yet (or was skipped for prefers-reduced-motion). */
export function scrollToHash(hash: string) {
  const target = hash === "#" ? null : document.querySelector(hash);
  if (hash !== "#" && !target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target ? (target as HTMLElement) : 0, {
      offset: target ? NAVBAR_OFFSET : 0,
      duration: 1.6,
      easing: EASE_OUT_QUART,
    });
  } else if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function handleAnchorNav(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  scrollToHash(href);
}
