import Image from "next/image";
import { mailtoLink, whatsappLink } from "@/lib/contact";

const STRATEGIC_SESSION_LINK = whatsappLink(
  "Olá! Gostaria de solicitar uma sessão estratégica com a Insight Assessoria."
);

const FOOTER_LINKS = [
  { label: "Privacidade", href: "/privacidade" },
  { label: "Termos", href: "/termos" },
  { label: "Contato", href: mailtoLink("Contato — Insight Assessoria") },
];

export default function CTAFooter() {
  return (
    <section id="contato" className="relative z-50 px-4 md:px-8 pt-6 md:pt-10">
      <div className="max-w-container mx-auto rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative bg-[#070319]/45 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30 px-8 py-20 md:py-28">
        {/* Brilhos decorativos — o card era o único da página totalmente
            "apagado" por dentro; dose leve pra fechar o site com energia. */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-accent/12 blur-[110px] animate-glow-pulse" />
          <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-secondary/15 blur-[100px]" />
          <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-gold/[0.06] blur-[90px]" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center reveal-on-scroll">
          <div className="inline-block mb-6">
            <span className="material-symbols-outlined text-4xl text-gold/60 font-light">
              diamond
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
            Pronto para Engenheirar sua <br />
            <span className="text-accent">Próxima Fase de Crescimento?</span>
          </h2>
          <p className="text-lg text-white/70 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
            Agende uma consultoria privada com nossos diretores estratégicos
            para avaliar sua arquitetura atual de marketplace e identificar
            oportunidades de alavancagem exclusivas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href={STRATEGIC_SESSION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-elegant text-white px-10 py-5 rounded-full font-heading font-semibold text-sm tracking-wide shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
            >
              Solicitar Sessão Estratégica
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
            <a
              href="#lideranca"
              className="bg-white text-primary border border-outline/30 px-10 py-5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-surface-variant hover:border-primary/30 transition-all duration-300 shadow-sm inline-flex items-center justify-center"
            >
              Conheça os Fundadores
            </a>
          </div>
        </div>
      </div>

      <footer className="relative max-w-container mx-auto my-6 md:my-10 overflow-hidden rounded-[2.5rem] md:rounded-[3rem] bg-[#070319]/45 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30 text-white/50 text-xs">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-secondary/12 blur-[100px]" />
        <div className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-gold/[0.06] blur-[90px]" />
        <div
          aria-hidden="true"
          className="relative h-px w-full bg-linear-to-r from-transparent via-gold/30 to-transparent"
        />
        <div className="relative px-8 md:px-16 pt-20 pb-12">
          <div className="max-w-container mx-auto flex flex-col items-center text-center gap-8">
            <div className="font-heading text-xl font-bold text-white tracking-tight flex items-center gap-3">
              <Image
                src="/logo-icon.png"
                alt=""
                width={40}
                height={40}
                className="w-10 h-10"
              />
              Insight Assessoria
            </div>
            <p className="font-light leading-relaxed text-white/40">
              © {new Date().getFullYear()} Insight Assessoria. Inteligência de
              Alta Performance para Marketplaces Globais.
            </p>
            <div className="flex gap-10 font-medium tracking-[0.2em]">
              {FOOTER_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="hover:text-white transition-colors duration-300 uppercase relative group"
                >
                  {label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-gold/60 transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
