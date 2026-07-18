import Image from "next/image";
import ParticleField from "./ParticleField";

type Founder = {
  name: string;
  role: string;
  bio: string;
  image: string;
  delay: string;
  offsetTop?: boolean;
};

// TODO: substituir por nomes, cargos, bios e fotos reais dos sócios
const FOUNDERS: Founder[] = [
  {
    name: "Nome do Sócio",
    role: "CEO & Estrategista Chefe",
    bio: "Especialista em modelagem financeira complexa e arquitetura de negócios digitais escaláveis.",
    image:
      "",
    delay: "0.2s",
  },
  {
    name: "Nome da Sócia",
    role: "COO & Head de Inovação",
    bio: "Lidera a integração de inteligência artificial e otimização operacional nos processos de marketplace.",
    image:
      "",
    delay: "0.4s",
    offsetTop: true,
  },
];

export default function Leadership() {
  return (
    <section
      id="lideranca"
      className="sticky-section bg-surface-variant z-30 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/40 to-transparent pointer-events-none" />
      <div className="absolute -left-40 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[80px]" />
      <ParticleField tone="light" />

      <div className="max-w-container mx-auto px-8 md:px-16 w-full relative z-10">
        <div className="grid md:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="md:col-span-5 reveal-on-scroll">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[56px] font-bold text-primary mb-8 leading-tight tracking-tight">
              Os Arquitetos
              <br />
              <span className="text-gradient">do Crescimento.</span>
            </h2>
            <div className="divider-delicate" />
            <div className="relative pl-8 mb-10">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary to-transparent rounded-full" />
              <span className="material-symbols-outlined text-primary/20 absolute -left-2 -top-4 text-4xl font-serif">
                format_quote
              </span>
              <p className="text-lg text-on-surface-variant leading-relaxed italic font-light relative z-10">
                &ldquo;No complexo ecossistema dos marketplaces globais,
                intuição não é suficiente. Você precisa de precisão
                matemática e visão estratégica.&rdquo;
              </p>
            </div>
            <p className="text-on-surface-variant leading-relaxed font-light text-[15px]">
              Não apenas aconselhamos; engenheiramos ecossistemas. Integrando
              análises avançadas com profunda expertise de mercado, nossa
              liderança construiu um portfólio projetado para resolver cada
              ponto de atrito no ciclo de vida do comércio digital.
            </p>
          </div>

          <div className="md:col-span-7 grid sm:grid-cols-2 gap-10 lg:gap-16">
            {FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className={`reveal-on-scroll founder-card text-center group ${
                  founder.offsetTop ? "sm:mt-20" : ""
                }`}
                style={{ transitionDelay: founder.delay }}
              >
                <div className="relative w-56 h-56 mx-auto mb-8 cursor-pointer">
                  <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl group-hover:bg-gold/40 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary hex-mask opacity-10 group-hover:opacity-20 transition-opacity duration-500 scale-110" />
                  <div className="absolute inset-1 bg-white hex-mask p-1 z-10 transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_3px_rgba(212,175,55,0.85)]">
                    <div className="w-full h-full bg-surface-variant hex-mask overflow-hidden relative">
                      {founder.image ? (
                        <>
                          <Image
                            alt={founder.name}
                            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            src={founder.image}
                            fill
                            sizes="224px"
                          />
                          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 mix-blend-multiply" />
                        </>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary via-secondary to-accent text-white/70">
                          <span className="material-symbols-outlined text-3xl font-light">
                            person
                          </span>
                          <p className="text-[9px] uppercase tracking-[0.15em] font-medium">
                            Foto em breve
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <h4 className="font-heading text-2xl font-bold text-primary mb-1">
                  {founder.name}
                </h4>
                <p className="text-[11px] font-semibold text-secondary uppercase tracking-[0.2em] mb-4">
                  {founder.role}
                </p>
                <div className="w-8 h-[1px] bg-outline/40 mx-auto mb-4" />
                <p className="text-sm text-on-surface-variant px-4 font-light leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
