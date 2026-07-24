import Image from "next/image";

type Founder = {
  name: string;
  role: string;
  bio: string;
  image: string;
  instagram: string;
  delay: string;
  offsetTop?: boolean;
};

const FOUNDERS: Founder[] = [
  {
    name: "Samuel Souza",
    role: "CEO",
    bio: "Ex-militar, traz disciplina de comando e visão estratégica para a gestão de operações de marketplace em escala.",
    image: "/samuel.jpg",
    instagram: "https://www.instagram.com/eusousamuelsouza_/",
    delay: "0.2s",
  },
  {
    name: "Lavínia Fakih",
    role: "COO",
    bio: "Une sensibilidade de mercado e mentoria estratégica para transformar marcas de moda em operações de e-commerce de alta performance.",
    image: "/lavinia.jpg",
    instagram: "https://www.instagram.com/laviniafakih/",
    delay: "0.4s",
    offsetTop: true,
  },
];

export default function Leadership() {
  return (
    <section id="lideranca" className="relative z-20 px-4 md:px-8 py-6 md:py-10">
      <div className="max-w-container mx-auto rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative bg-[#070319]/45 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30">
        <div className="absolute -left-40 top-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[80px] animate-glow-pulse" />
        <div className="absolute -right-32 -bottom-24 w-[420px] h-[420px] bg-secondary/12 rounded-full blur-[100px]" />

        <div className="px-8 md:px-16 py-20 md:py-28 relative z-10">
        <div className="grid md:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="md:col-span-5 reveal-on-scroll">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[56px] font-bold text-white mb-8 leading-tight tracking-tight">
              Os Arquitetos
              <br />
              <span className="text-gradient">do Crescimento.</span>
            </h2>
            <div className="divider-delicate" />
            <div className="relative pl-8 mb-10">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary to-transparent rounded-full" />
              <span className="material-symbols-outlined text-white/20 absolute -left-2 -top-4 text-4xl font-serif">
                format_quote
              </span>
              <p className="text-lg text-white/70 leading-relaxed italic font-light relative z-10">
                &ldquo;No complexo ecossistema dos marketplaces globais,
                intuição não é suficiente. Você precisa de precisão
                matemática e visão estratégica.&rdquo;
              </p>
            </div>
            <p className="text-white/70 leading-relaxed font-light text-[15px]">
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
                <a
                  href={founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram de ${founder.name}`}
                  className="relative w-56 h-56 mx-auto mb-8 cursor-pointer block"
                >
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
                  <div className="absolute bottom-1 right-1 z-20 w-10 h-10 rounded-full bg-gold flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300 ease-out shadow-lg shadow-black/40">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-5 h-5 text-primary"
                    >
                      <rect
                        x="2.5"
                        y="2.5"
                        width="19"
                        height="19"
                        rx="5"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                    </svg>
                  </div>
                </a>
                <h4 className="font-heading text-2xl font-bold text-white mb-1">
                  {founder.name}
                </h4>
                <p className="text-[11px] font-semibold text-secondary uppercase tracking-[0.2em] mb-4">
                  {founder.role}
                </p>
                <div className="w-8 h-[1px] bg-white/30 mx-auto mb-4" />
                <p className="text-sm text-white/60 px-4 font-light leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
