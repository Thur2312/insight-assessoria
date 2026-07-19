import { whatsappLink } from "@/lib/contact";
import TypewriterHeading from "./TypewriterHeading";
import HeroDashboard from "./HeroDashboard";
import MarketplaceHighlights from "./MarketplaceHighlights";

const SPECIALIST_LINK = whatsappLink(
  "Olá! Gostaria de falar com um especialista da Insight Assessoria."
);

export default function Hero() {
  return (
    <section
      id="inicio"
      className="sticky-section bg-gradient-elegant z-10 min-h-screen flex-col justify-center pt-32 pb-10"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-accent/15 blur-[100px] animate-glow-pulse"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-[10%] left-[5%] w-[800px] h-[800px] rounded-full bg-secondary/15 blur-[120px] animate-glow-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-gold/8 blur-[80px]" />
      </div>

      <div className="max-w-container mx-auto px-8 md:px-16 w-full relative z-10 grid md:grid-cols-12 gap-12 lg:gap-8 items-center flex-1">
        <div className="md:col-span-6 space-y-8 animate-hero-fade-up">
          <TypewriterHeading
            className="font-heading text-5xl md:text-6xl lg:text-[72px] font-bold leading-[1.05] tracking-tight"
            segments={[
              { text: "Liderança que ", className: "text-white" },
              {
                text: "Transforma",
                className: "text-gradient",
                block: true,
                rotate: [
                  "Transforma",
                  "Revoluciona",
                  "Impulsiona",
                  "Acelera",
                  "Redefine",
                ],
              },
              { text: "o Varejo Digital.", className: "text-white" },
            ]}
          />

          <p className="text-lg md:text-xl text-white/70 max-w-lg leading-relaxed font-light">
            Arquitetamos ecossistemas de marketplace de alta performance.
            Combinamos consultoria estratégica, IA de ponta e excelência
            operacional para escalar negócios digitais globalmente.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-5 pt-6 animate-hero-fade-up"
            style={{ animationDelay: "3.2s" }}
          >
            <div className="btn-border-wrap">
              <a
                href="#metodologia"
                className="btn-fill-left relative inline-flex text-white px-8 py-4.5 rounded-full font-heading font-semibold text-center items-center justify-center gap-2"
              >
                Descubra a Metodologia
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <a
              href={SPECIALIST_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/25 text-white px-8 py-4.5 rounded-full font-heading font-semibold text-center hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              Fale com um Especialista
            </a>
          </div>
        </div>

        <div className="md:col-span-6 min-w-0 relative flex items-center justify-center">
          <HeroDashboard />
        </div>
      </div>

      <div
        className="max-w-container mx-auto px-8 md:px-16 w-full relative z-10 mt-14 md:mt-20 animate-hero-fade-up"
        style={{ animationDelay: "0.6s" }}
      >
        <MarketplaceHighlights />
      </div>
    </section>
  );
}
