import Image from "next/image";

type Service = {
  icon: string;
  title: string;
  eyebrow: string;
  description: string;
  delay: string;
  // Enquanto só o Seller Finance tem foto, ele usa o layout com imagem de
  // fundo; os outros dois continuam no cartão de ícone até as fotos
  // chegarem — basta preencher `image` neles depois pra migrar sozinho.
  image?: string;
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
    image: "/ecosystem/seller-finance.png",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecossistema" className="relative z-30 px-4 md:px-8 py-6 md:py-10">
      <div className="max-w-container mx-auto rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative bg-[#070319]/45 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="px-8 md:px-16 py-20 md:py-28 relative z-10">
          <div className="text-center mb-24 reveal-on-scroll">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              O Ecossistema Insight
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mx-auto rounded-full mb-8" />
            <p className="text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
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

                {service.image ? (
                  <div className="transition-transform duration-500 hover:-translate-y-2 group">
                    <div
                      className="relative rounded-2xl overflow-hidden bg-[#070319] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
                      style={{ aspectRatio: "755 / 535" }}
                    >
                      <Image
                        src={service.image}
                        alt={`Painel do produto ${service.title}`}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/60 to-transparent" />
                      <span className="absolute top-4 left-4 text-[11px] font-medium text-white bg-black/30 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1">
                        {service.eyebrow}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white mt-6 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed text-sm font-light">
                      {service.description}
                    </p>
                  </div>
                ) : (
                  <div className="relative glass p-10 rounded-[2rem] interactive-card group bg-white/40 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.5)]">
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
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
