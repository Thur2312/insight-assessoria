
"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(raw: string) {
  const match = raw.match(/\d+([.,]\d+)?/);
  if (!match || match.index === undefined) {
    return { prefix: raw, number: null as number | null, suffix: "", decimals: 0 };
  }
  const prefix = raw.slice(0, match.index);
  const suffix = raw.slice(match.index + match[0].length);
  const decimals = match[0].includes(",")
    ? match[0].split(",")[1].length
    : match[0].includes(".")
      ? match[0].split(".")[1].length
      : 0;
  const number = parseFloat(match[0].replace(",", "."));
  return { prefix, number, suffix, decimals };
}

export default function CountUp({
  value,
  duration = 1400,
}: {
  value: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Renderiza o valor final de cara — SSR e usuários sem JS sempre veem o
  // número real. A contagem de 0 até aqui só substitui isso no momento em
  // que o card entra na viewport, evitando qualquer flash antes do scroll.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { prefix, number, suffix, decimals } = parseValue(value);
    if (number === null) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame: number;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(`${prefix}${(number * eased).toFixed(decimals)}${suffix}`);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}
