"use client";

import { useEffect, useRef, useState } from "react";

type SectionDividerProps = {
  /** Cor de fundo da seção acima (hex ou var(--color-*)) */
  from: string;
  /** Cor de fundo da seção abaixo */
  to: string;
};

/**
 * Costura entre duas seções: a cor "from" é desvanecida sobre a cor "to"
 * usando uma máscara com curva ease-in-out (em vez de um blend linear),
 * para a transição acelerar no meio e suavizar nas pontas.
 */
const FADE_MASK =
  "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.98) 10%, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0.02) 90%, transparent 100%)";

/**
 * Filete dourado que se desenha do centro para as bordas quando a costura
 * entra na viewport — mesma linguagem do border superior do rodapé
 * (transparent → gold → transparent), só que animado. Gold = #D4AF37.
 */
const LINE_GRADIENT =
  "linear-gradient(to right, transparent 0%, rgba(212,175,55,0.45) 22%, rgba(212,175,55,0.7) 50%, rgba(212,175,55,0.45) 78%, transparent 100%)";

export default function SectionDivider({ from, to }: SectionDividerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    // Mesma convenção do ParticleField: com prefers-reduced-motion a linha
    // aparece já no estado final, sem animação.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduceMotion(true);
      setDrawn(true);
      return;
    }

    // Dispara uma única vez por costura — nada de rAF contínuo aqui.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative h-16 md:h-24 w-full overflow-hidden"
      style={{ background: to }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: from,
          maskImage: FADE_MASK,
          WebkitMaskImage: FADE_MASK,
        }}
      />
      <div
        className="absolute left-0 right-0 top-1/2 h-px"
        style={{
          background: LINE_GRADIENT,
          transform: drawn ? "scaleX(1)" : "scaleX(0)",
          opacity: drawn ? 1 : 0,
          transformOrigin: "center",
          transition: reduceMotion
            ? "none"
            : "transform 800ms cubic-bezier(0.4, 0, 0.2, 1), opacity 500ms ease-out",
          willChange: drawn ? undefined : "transform, opacity",


        }}
      />
    </div>
  );
}
