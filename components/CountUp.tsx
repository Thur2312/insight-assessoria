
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
  // Card do Hero já está visível ao carregar a página — não faz sentido
  // esperar o IntersectionObserver, a contagem deve começar de cara.
  startOnMount = false,
  delay = 0,
}: {
  value: string;
  duration?: number;
  startOnMount?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Renderiza o valor final de cara — SSR e usuários sem JS sempre veem o
  // número real. A contagem de 0 até aqui só substitui isso no momento em
  // que a animação começa; `count-up-pending` (globals.css) esconde esse
  // valor final via CSS assim que `.js` está presente, para o JS nunca
  // deixar o número real "piscar" antes do reset para zero.
  const [display, setDisplay] = useState(value);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { prefix, number, suffix, decimals } = parseValue(value);
    if (number === null) {
      setHasStarted(true);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasStarted(true);
      return;
    }

    let frame: number;
    let timeout: number;

    const run = () => {
      setDisplay(`${prefix}${(0).toFixed(decimals)}${suffix}`);
      setHasStarted(true);

      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(`${prefix}${(number * eased).toFixed(decimals)}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (startOnMount) {
      timeout = window.setTimeout(run, delay);
      return () => {
        window.clearTimeout(timeout);
        if (frame) cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration, startOnMount, delay]);

  return (
    <span ref={ref} className={startOnMount && !hasStarted ? "count-up-pending" : undefined}>
      {display}
    </span>
  );
}
