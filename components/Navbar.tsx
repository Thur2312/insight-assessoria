"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/contact";
import { handleAnchorNav } from "@/lib/lenis";

const NAV_LINKS = [
  { href: "#metodologia", label: "Metodologia" },
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#lideranca", label: "Liderança" },
  { href: "#impacto", label: "Impacto" },
];

const CONTACT_WHATSAPP_LINK = whatsappLink(
  "Olá! Gostaria de falar com um especialista da Insight Assessoria."
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 px-8 md:px-16 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div
        className={`max-w-container mx-auto glass rounded-full px-8 py-4 flex justify-between items-center border border-white/40 transition-shadow duration-500 ${
          scrolled ? "shadow-sm" : "shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
        }`}
      >
        <a
          href="#"
          onClick={(e) => handleAnchorNav(e, "#")}
          className="font-heading font-bold text-xl tracking-tight text-primary flex items-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-secondary" />
          Insight Assessoria
        </a>

        <div className="hidden md:flex space-x-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorNav(e, link.href)}
              className="text-[13px] font-medium text-on-surface-variant hover:text-primary transition-colors uppercase tracking-[0.1em] relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href={CONTACT_WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex btn-elegant text-white px-7 py-3 rounded-full font-heading font-semibold text-sm shadow-md"
        >
          Fale com um Especialista
        </a>

        <button
          className="md:hidden text-primary"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden max-w-container mx-auto mt-3 glass rounded-3xl border border-white/40 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-8 py-6 gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setMenuOpen(false);
                handleAnchorNav(e, link.href);
              }}
              className="py-3 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest border-b border-outline/10 last:border-none"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="btn-elegant text-white px-7 py-3.5 rounded-full font-heading font-semibold text-sm shadow-md text-center mt-4"
          >
            Fale com um Especialista
          </a>
        </div>
      </div>
    </nav>
  );
}
