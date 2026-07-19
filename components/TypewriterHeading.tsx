"use client";

import { useEffect, useState } from "react";
import CyclingWord from "./CyclingWord";

type Segment = {
  text: string;
  className?: string;
  block?: boolean;
  /** Sinônimos pra ciclar (estilo texto rotativo) depois que a digitação
      inicial terminar. A primeira palavra deve ser o próprio `text`, pra
      troca ser imperceptível. */
  rotate?: string[];
};

/**
 * Types a multi-segment heading character by character, honoring each
 * segment's own color/gradient class (so e.g. the accent word stays
 * accent-colored as it's revealed instead of inheriting the base tone).
 * Falls back to rendering the full text instantly under
 * prefers-reduced-motion — no partial-reveal state to get stuck in.
 */
export default function TypewriterHeading({
  segments,
  speed = 35,
  startDelay = 400,
  className = "",
}: {
  segments: Segment[];
  speed?: number;
  startDelay?: number;
  className?: string;
}) {
  const totalLength = segments.reduce((sum, seg) => sum + seg.text.length, 0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduceMotion(true);
      setVisibleCount(totalLength);
      setDone(true);
      return;
    }

    let interval: ReturnType<typeof setInterval>;
    const startTimeout = setTimeout(() => {
      let count = 0;
      interval = setInterval(() => {
        count += 1;
        setVisibleCount(count);
        if (count >= totalLength) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalLength, speed, startDelay]);

  let consumed = 0;

  return (
    <h1 className={className}>
      {segments.map((seg, i) => {
        const segStart = consumed;
        consumed += seg.text.length;
        const visible = reduceMotion
          ? seg.text
          : seg.text.slice(0, Math.max(0, visibleCount - segStart));
        const isTypingHere =
          !reduceMotion && !done && visibleCount > segStart && visibleCount < consumed;

        // Digitação concluída + segmento rotativo → o CyclingWord assume,
        // já montado com a primeira palavra completa (idêntica ao texto
        // recém-digitado), então a troca de componente é invisível. A
        // classe (ex: gradiente) vai direto nos spans de texto do
        // CyclingWord — um wrapper não pintaria o gradiente nos filhos.
        // Ele trata prefers-reduced-motion internamente (fica fixo na 1ª).
        const content =
          done && seg.rotate ? (
            <CyclingWord words={seg.rotate} className={seg.className} />
          ) : (
            <span className={seg.className}>
              {visible}
              {isTypingHere && <span className="typewriter-cursor">&nbsp;</span>}
            </span>
          );

        return seg.block ? (
          <span className="block mt-2" key={i}>
            {content}
          </span>
        ) : (
          <span key={i}>{content}</span>
        );
      })}
      {!done && !reduceMotion && visibleCount === 0 && (
        <span className="typewriter-cursor">&nbsp;</span>
      )}
    </h1>
  );
}
