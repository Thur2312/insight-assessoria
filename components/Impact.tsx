import CountUp from "./CountUp";

type Stat = {
  icon: string;
  value: string;
  label: string;
  offsetTop?: boolean;
};

// TODO: números placeholder — confirmar valores reais com o cliente
const STATS: Stat[] = [
  { icon: "account_balance_wallet", value: "R$ 1B+", label: "Transacionados YoY" },
  { icon: "rocket_launch", value: "500+", label: "Operações Escaladas", offsetTop: true },
  { icon: "handshake", value: "98%", label: "Retenção de Clientes" },
  { icon: "insights", value: "12+", label: "Anos de Expertise", offsetTop: true },
];

export default function Impact() {
  return (
    <section id="impacto" className="relative z-40 px-4 md:px-8 py-6 md:py-10 text-white">
      <div className="max-w-container mx-auto rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative bg-primary/70 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [background-size:30px_30px] opacity-40 mix-blend-overlay" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(61, 139, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(24, 91, 187, 0.4) 0%, transparent 60%)",
          }}
        />

        <div className="px-8 md:px-16 py-20 md:py-28 relative z-10">
        <div className="grid md:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="md:col-span-5 reveal-on-scroll">
            <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8 leading-[1.1] tracking-tight">
              Resultados
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
                Quantificáveis.
              </span>
            </h2>
            <div className="w-12 h-[2px] bg-gold mb-8" />
            <p className="text-lg text-white/70 font-light leading-relaxed mb-12">
              Operamos na intersecção entre estratégia e dados. Nossas
              metodologias são continuamente validadas pelo crescimento
              composto dos ecossistemas que gerenciamos.
            </p>
          </div>

          <div
            className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 reveal-on-scroll"
            style={{ transitionDelay: "0.3s" }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`dark-glass shine-hover p-10 rounded-[2rem] border-white/10 hover:border-gold/40 hover:bg-white/[0.03] transition-colors duration-300 group ${
                  stat.offsetTop ? "sm:translate-y-12" : ""
                }`}
              >
                <div className="relative z-10 w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-gold/20 transition-colors duration-500">
                  <span className="material-symbols-outlined text-3xl text-white font-light">
                    {stat.icon}
                  </span>
                </div>
                <div className="relative z-10 font-heading text-5xl font-bold mb-3 tracking-tight text-white tabular-nums">
                  <CountUp value={stat.value} />
                </div>
                <p className="relative z-10 text-[11px] text-white/60 uppercase tracking-[0.2em] font-medium flex items-center gap-2">
                  <span className="w-3 h-px bg-gold/50" /> {stat.label}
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
