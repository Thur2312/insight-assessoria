import type { ComponentType, SVGProps } from "react";
import { SiShopee, SiTiktok } from "react-icons/si";

type Platform = {
  name: string;
  points: string[];
} & (
  // Shopee e TikTok têm ícone vetorial pronto (Simple Icons via react-icons)
  // — nítido em qualquer tamanho, sem os artefatos de recortar um PNG.
  | { Icon: ComponentType<SVGProps<SVGSVGElement>>; iconSrc?: undefined }
  // Mercado Livre não tem ícone em nenhuma lib de ícones (Simple Icons,
  // Font Awesome etc. não cobrem a marca) — usa o PNG recortado como
  // máscara CSS, o que produz o mesmo silhouette de cor única dos SVGs
  // em vez de depender de filtro (grayscale/contrast) pra imitar o tom.
  | { Icon?: undefined; iconSrc: string }
);

// Ordem por relevância de mercado no Brasil (líder de market share primeiro):
// Mercado Livre > Shopee > TikTok Shop. Diferenciais resumidos de pesquisa
// de mercado 2026 (ver fontes na conversa) — não são números da Insight.
const PLATFORMS: Platform[] = [
  {
    name: "Mercado Livre",
    iconSrc: "/logos/icon-mercado-livre.png",
    points: ["Líder de mercado (~35% share)", "Logística mais madura do país"],
  },
  {
    name: "Shopee",
    Icon: SiShopee,
    points: ["2º maior marketplace do Brasil", "Forte em preço, cupom e frete grátis"],
  },
  {
    name: "TikTok Shop",
    Icon: SiTiktok,
    points: ["Volume cresceu +129% em 1 ano", "Vende por vídeo e live, não busca"],
  },
];

/**
 * Substitui o carrossel infinito anterior: com só 3 marketplaces, um loop
 * contínuo deixava a repetição óbvia. Cards estáticos comunicam mais (o
 * diferencial de cada plataforma) sem sugerir uma escala de parceiros que
 * não existe.
 */
export default function MarketplaceHighlights() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
      {PLATFORMS.map((platform) => (
        <div
          key={platform.name}
          className="dark-glass shine-hover rounded-2xl border-white/10 px-6 py-7 md:px-7 md:py-8 hover:border-gold/30 transition-colors duration-300 group"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 md:w-11 md:h-11 shrink-0 text-white/75 group-hover:text-white transition-colors duration-300">
              {platform.Icon ? (
                <platform.Icon className="w-full h-full" />
              ) : (
                <span
                  aria-hidden
                  className="block w-full h-full bg-current"
                  style={{
                    WebkitMaskImage: `url(${platform.iconSrc})`,
                    maskImage: `url(${platform.iconSrc})`,
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                  }}
                />
              )}
            </div>
            <span className="font-heading text-base md:text-lg font-bold text-white tracking-tight">
              {platform.name}
            </span>
          </div>
          <ul className="space-y-2">
            {platform.points.map((point) => (
              <li
                key={point}
                className="text-[11px] text-white/60 uppercase tracking-widest font-medium flex items-start gap-2"
              >
                <span className="w-3 h-px bg-gold/50 shrink-0 mt-1.25" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
