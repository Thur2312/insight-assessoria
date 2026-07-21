import CountUp from "./CountUp";

type Stat = {
  icon: string;
  value: string;
  label: string;
};

// Mesmos números (placeholder, a confirmar com o cliente) usados em Impact.tsx
// — mantém o Hero consistente com a seção de resultados em vez de inventar
// estatísticas novas.
const HERO_STATS: Stat[] = [
  { icon: "rocket_launch", value: "25,5 M+", label: "Operações escaladas" },
  { icon: "handshake", value: "98%", label: "Retenção de clientes" },
  { icon: "insights", value: "3+", label: "Anos de expertise" },
];

// Curva ascendente estilizada — ilustrativa (não são dados reais), só reforça
// visualmente a leitura de "crescimento" por trás dos números abaixo.
const CHART_POINTS =
  "0,74 40,68 80,70 120,52 160,56 200,34 240,38 280,14 320,18 360,4";

export default function HeroDashboard() {
  return (
    <div className="relative w-full max-w-[480px] mx-auto animate-hero-scale-in">
      <div className="absolute -top-10 -right-6 w-64 h-64 rounded-full bg-accent/20 blur-[90px] animate-glow-pulse" />
      <div
        className="absolute -bottom-14 -left-10 w-72 h-72 rounded-full bg-secondary/20 blur-[100px] animate-glow-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="dark-glass relative rounded-[2rem] border-white/10 p-8 md:p-9 shadow-2xl shadow-black/40 -rotate-2">
        <div className="flex items-center justify-between mb-7">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Performance em tempo real
          </span>
          <span className="material-symbols-outlined text-white/30 text-xl">
            monitoring
          </span>
        </div>

        <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2">
          GMV transacionado
        </p>
        <p className="font-heading text-4xl md:text-[44px] font-bold text-white tracking-tight tabular-nums mb-6">
          <CountUp value="R$ 1,25 M+" startOnMount delay={350} />
        </p>

        <svg
          viewBox="0 0 360 84"
          className="w-full h-20 mb-8 animate-chart-rise"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3D8BFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3D8BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points={`0,84 ${CHART_POINTS} 360,84`}
            fill="url(#heroChartFill)"
          />
          <polyline
            points={CHART_POINTS}
            fill="none"
            stroke="#3D8BFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <span className="material-symbols-outlined text-white/40 text-base mb-2 block">
                {stat.icon}
              </span>
              <p className="font-heading text-xl md:text-2xl font-bold text-white tracking-tight tabular-nums mb-1">
                <CountUp value={stat.value} startOnMount delay={550} />
              </p>
              <p className="text-[10px] text-white/50 uppercase tracking-[0.1em] leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>  
    </div>
  );
}
