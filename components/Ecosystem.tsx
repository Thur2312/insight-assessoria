import ParticleField from "./ParticleField";

type Service = {
  icon: string;
  title: string;
  eyebrow: string;
  description: string;
  delay: string;
};

const SERVICES: Service[] = [
  {
    icon: "storefront",
    title: "Insight Seller",
    eyebrow: "Excelência Operacional",
    description:
      "O motor central. Gestão operacional de ponta a ponta, otimização logística e estratégias de execução diária para contas de marketplace de alto nível.",
    delay: "0.1s",
  },
  {
    icon: "psychology",
    title: "Mentoria",
    eyebrow: "Consultoria Estratégica",
    description:
      "Coaching de alto nível e planejamento arquitetônico para executivos C-level navegando em complexas transformações digitais.",
    delay: "0.2s",
  },
  {
    icon: "account_balance",
    title: "Seller Finance",
    eyebrow: "Injeção de Capital",
    description:
      "Soluções de crédito personalizadas e modelos de capital de giro desenhados especificamente para os rápidos ciclos de fluxo de caixa em escala.",
    delay: "0.3s",
  },
];

export default function Ecosystem() {
  return (
    <section
      id="ecossistema"
      className="sticky-section bg-surface z-20 relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
      <ParticleField tone="light" />

      <div className="max-w-container mx-auto px-8 md:px-16 w-full relative z-10">
        <div className="text-center mb-24 reveal-on-scroll">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight">
            O Ecossistema Insight
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mx-auto rounded-full mb-8" />
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            Um portfólio sincronizado de empresas especializadas, projetado
            para acelerar cada fase do domínio do seu marketplace.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className="relative reveal-on-scroll"
              style={{ transitionDelay: service.delay }}
            >
              {index > 0 && (
                <div className="hidden md:block absolute top-18 -left-8 lg:-left-12 w-8 lg:w-12 h-0.5 bg-gradient-to-r from-gold/10 via-gold to-gold" />
              )}
              <div className="relative glass p-10 rounded-[2rem] interactive-card group bg-white/40">
                <div className="w-16 h-16 rounded-2xl bg-surface-variant text-primary border border-outline/10 flex items-center justify-center mb-8 interactive-icon-wrapper">
                  <span className="material-symbols-outlined text-3xl font-light">
                    {service.icon}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-[11px] font-bold text-secondary uppercase tracking-[0.15em] mb-5 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-secondary" /> {service.eyebrow}
                </p>
                <p className="text-on-surface-variant leading-relaxed text-sm font-light">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
