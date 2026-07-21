import Image from "next/image";

type Service = {
  icon: string;
  title: string;
  eyebrow: string;
  description: string;
  delay: string;
  // Sem `image`, o card mostra um placeholder no lugar da foto — basta
  // preencher aqui quando a foto/mockup real chegar.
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
    image: "/ecosystem/insight-seller.jpeg",
  },
  {
    icon: "psychology",
    title: "Mentoria",
    eyebrow: "Consultoria Estratégica",
    description:
      "Coaching de alto nível e planejamento arquitetônico para executivos C-level navegando em complexas transformações digitais.",
    delay: "0.2s",
    image: "/ecosystem/mentoria.png",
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

                <div className="transition-transform duration-500 hover:-translate-y-2 group">
                  <div
                    className="shine-hover relative rounded-2xl overflow-hidden bg-[#070319] shadow-[0_25px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
                    style={{ aspectRatio: "755 / 535" }}
                  >
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={`Painel do produto ${service.title}`}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover object-center scale-[1.18] transition-transform duration-500 ease-out group-hover:scale-[1.28]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/[0.07] to-white/[0.02]">
                        <span className="material-symbols-outlined text-white/20 text-6xl font-light">
                          {service.icon}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mt-6 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[11px] font-bold text-secondary uppercase tracking-[0.15em] mb-3 flex items-center gap-2">
                    <span className="w-4 h-[1px] bg-secondary" /> {service.eyebrow}
                  </p>
                  <p className="text-white/60 leading-relaxed text-sm font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
