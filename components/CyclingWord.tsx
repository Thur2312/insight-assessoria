"use client";

import { useEffect, useState } from "react";

const LINE_HEIGHT_EM = 1.2;

/**
 * Texto rotativo estilo "rolo de slot machine": a palavra atual é empurrada
 * pra cima e a próxima entra por baixo, a cada `intervalMs`. A primeira
 * palavra é idêntica ao texto que o TypewriterHeading acabou de digitar, pra
 * assumir sem "pulo" quando ele troca de componente. Sob
 * prefers-reduced-motion, fica parada na primeira palavra, sem ciclo.
 */
export default function CyclingWord({
  words,
  className = "",
  intervalMs = 3000,
  startDelay = 2600,
}: {
  words: string[];
  className?: string;
  intervalMs?: number;
  startDelay?: number;
}) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduceMotion(true);
      return;
    }

    let cycle: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      cycle = setInterval(() => setIndex((i) => i + 1), intervalMs);
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearInterval(cycle);
    };
  }, [intervalMs, startDelay]);

  // Ao alcançar a cópia extra da 1ª palavra (fim do loop), espera a
  // transição terminar e "teleporta" de volta ao índice 0 sem transição.
  useEffect(() => {
    if (index !== words.length) return;
    const reset = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, 650);
    return () => clearTimeout(reset);
  }, [index, words.length]);

  // Reativa a transição só depois que o "teleporte" acima já pintou na
  // tela — dois rAF garantem esse frame antes de ligar de novo.
  useEffect(() => {
    if (animate) return;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
    return () => cancelAnimationFrame(raf);
  }, [animate]);

  if (reduceMotion) {
    return <span className={className}>{words[0]}</span>;
  }

  const loopWords = [...words, words[0]];

  return (
    <span
      className="inline-block overflow-hidden align-top"
      style={{ height: `${LINE_HEIGHT_EM}em` }}
    >
      <span
        className="flex flex-col"
        style={{
          transform: `translateY(-${index * LINE_HEIGHT_EM}em)`,
          transition: animate
            ? "transform 0.65s cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
        }}
      >
        {loopWords.map((word, i) => (
          <span
            key={i}
            className={className}
            style={{ height: `${LINE_HEIGHT_EM}em`, lineHeight: `${LINE_HEIGHT_EM}em` }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
