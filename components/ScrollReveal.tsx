"use client";

import { useEffect } from "react";

/**
 * Observa todos os elementos com a classe `.reveal-on-scroll` na página e
 * adiciona `.is-visible` quando entram na viewport. Roda uma vez, montado
 * no layout da página — equivalente ao IntersectionObserver do <script>
 * original.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { root: null, rootMargin: "0px", threshold: 0.15 }
    );

    const targets = document.querySelectorAll(".reveal-on-scroll");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const floatEls = document.querySelectorAll<HTMLElement>(".animate-float");

    function handleMouseMove(e: MouseEvent) {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      floatEls.forEach((el) => {
        el.style.transform = `translate(${x * -10}px, ${y * -10}px)`;
      });
    }

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null;
}
