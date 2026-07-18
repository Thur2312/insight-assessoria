import { whatsappLink } from "@/lib/contact";
import ParticleField from "./ParticleField";

const SPECIALIST_LINK = whatsappLink(
  "Olá! Gostaria de falar com um especialista da Insight Assessoria."
);

export default function Hero() {
  return (
    <section
      id="inicio"
      className="sticky-section bg-gradient-elegant z-10 min-h-screen pt-32"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[100px] animate-glow-pulse"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-[10%] left-[5%] w-[800px] h-[800px] rounded-full bg-accent/5 blur-[120px] animate-glow-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-primary/3 blur-[80px]" />
        <ParticleField tone="light" />
      </div>

      <div className="max-w-container mx-auto px-8 md:px-16 w-full relative z-10 grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="md:col-span-6 space-y-8 reveal-on-scroll is-visible">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-[72px] font-bold text-primary leading-[1.05] tracking-tight">
            Liderança que{" "}
            <span className="text-gradient block mt-2">Transforma</span> o
            Varejo Digital.
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed font-light">
            Arquitetamos ecossistemas de marketplace de alta performance.
            Combinamos consultoria estratégica, IA de ponta e excelência
            operacional para escalar negócios digitais globalmente.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-6">
            <a
              href="#metodologia"
              className="btn-elegant text-white px-8 py-4.5 rounded-full font-heading font-semibold text-center shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              Descubra a Metodologia
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
            <a
              href={SPECIALIST_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary/20 text-primary px-8 py-4.5 rounded-full font-heading font-semibold text-center hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
            >
              Fale com um Especialista
            </a>
          </div>
        </div>

        <div
          className="md:col-span-6 relative reveal-on-scroll is-visible hidden md:block"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="relative animate-float">
            {/* overflow-hidden fica isolado aqui, só pra arredondar a foto — não pode
                envolver o card flutuante ou ele fica cortado no canto */}
            <div className="relative rounded-[2rem] overflow-hidden glass p-4 aspect-[4/5] shadow-elegant">
              {/* TODO: trocar por <Image src="..." fill ... /> quando a foto real chegar
                  — reintroduzir também o overlay bg-gradient-to-tr from-primary/10
                  to-transparent mix-blend-overlay pra dar a tonalidade de marca na foto */}
              <div className="w-full h-full rounded-[1.5rem] relative z-0 bg-gradient-to-br from-primary via-secondary to-accent flex flex-col items-center justify-center gap-4 text-white/70">
                <span className="material-symbols-outlined text-5xl font-light">
                  image
                </span>
                <p className="text-xs uppercase tracking-[0.2em] font-medium">
                  Imagem em breve
                </p>
              </div>
            </div>

            <div className="absolute bottom-12 -left-8 bg-white/90 backdrop-blur-xl p-5 rounded-2xl shadow-elegant border border-white flex items-center gap-5 z-20 transition-transform duration-500 hover:scale-105 cursor-default">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20">
                <span className="material-symbols-outlined text-secondary">
                  trending_up
                </span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-1">
                  Crescimento YoY
                </p>
                {/* placeholder — número precisa ser confirmado com o cliente */}
                <p className="font-heading text-2xl font-bold text-primary">
                  +342%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}