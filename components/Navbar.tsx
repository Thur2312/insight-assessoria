"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { whatsappLink } from "@/lib/contact";
import { handleAnchorNav } from "@/lib/lenis";

const NAV_LINKS = [
  { href: "#metodologia", label: "Metodologia" },
  { href: "#lideranca", label: "Liderança" },
  { href: "#ecossistema", label: "Ecossistema" },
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
      className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-16 ${
        scrolled
          ? "py-3 bg-[#070319]/70 backdrop-blur-md border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-container mx-auto flex justify-between items-center animate-hero-fade-down">
        <a
          href="#"
          onClick={(e) => handleAnchorNav(e, "#")}
          className="font-heading font-bold text-xl tracking-tight text-white flex items-center gap-3"
        >
          <Image
            src="/logo-icon.png"
            alt=""
            width={48}
            height={48}
            priority
            className="w-12 h-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
          />
          Insight Assessoria
        </a>

        <div className="hidden md:flex space-x-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorNav(e, link.href)}
              className="link-underline text-[13px] font-medium text-white/75 hover:text-white transition-colors uppercase tracking-[0.1em]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block btn-border-wrap">
          <a
            href={CONTACT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fill-left relative inline-flex text-white px-7 py-3 rounded-full font-heading font-semibold text-sm"
          >
            Fale com um Especialista
          </a>
        </div>

        <button
          className="md:hidden text-white"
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
        className={`md:hidden max-w-container mx-auto mt-3 bg-[#070319]/90 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden transition-all duration-300 ${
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
              className="py-3 text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest border-b border-white/10 last:border-none"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fill-left relative text-white px-7 py-3.5 rounded-full font-heading font-semibold text-sm text-center mt-4"
            onClick={() => setMenuOpen(false)}
          >
            Fale com um Especialista
          </a>
        </div>
      </div>
    </nav>
  );
}
