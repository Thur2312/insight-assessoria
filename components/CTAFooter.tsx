import { mailtoLink, whatsappLink } from "@/lib/contact";

const STRATEGIC_SESSION_LINK = whatsappLink(
  "Olá! Gostaria de solicitar uma sessão estratégica com a Insight Assessoria."
);
const CASE_STUDIES_LINK = mailtoLink(
  "Interesse em casos de sucesso — Insight Assessoria"
);

// TODO: "Privacidade" e "Termos" seguem sem destino até existirem páginas
// legais reais — não devem apontar para lugar nenhum até lá.
const FOOTER_LINKS = [
  { label: "Privacidade", href: "#" },
  { label: "Termos", href: "#" },
  { label: "Contato", href: mailtoLink("Contato — Insight Assessoria") },
];

export default function CTAFooter() {
  return (
    <section id="contato" className="bg-surface relative z-50 pt-section">
      <div className="max-w-4xl mx-auto px-8 text-center reveal-on-scroll mb-section">
        <div className="inline-block mb-6">
          <span className="material-symbols-outlined text-4xl text-gold/60 font-light">
            diamond
          </span>
        </div>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight">
          Pronto para Engenheirar sua <br />
          <span className="text-secondary">Próxima Fase de Crescimento?</span>
        </h2>
        <p className="text-lg text-on-surface-variant mb-12 font-light leading-relaxed max-w-3xl mx-auto">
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
            href={CASE_STUDIES_LINK}
            className="bg-white text-primary border border-outline/30 px-10 py-5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-surface-variant hover:border-primary/30 transition-all duration-300 shadow-sm inline-flex items-center justify-center"
          >
            Explorar Casos de Sucesso
          </a>
        </div>
      </div>

      <footer className="bg-primary pt-16 pb-8 px-8 md:px-16 text-white/50 text-xs border-t border-white/5">
        <div className="max-w-container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-heading text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondary" />
            Insight Assessoria
          </div>
          <p className="text-center md:text-left font-light">
            © {new Date().getFullYear()} Insight Assessoria. Inteligência de
            Alta Performance para Marketplaces Globais.
          </p>
          <div className="flex gap-8 font-medium tracking-widest">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="hover:text-white transition-colors uppercase relative group"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}
