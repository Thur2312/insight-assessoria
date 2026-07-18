type SectionDividerProps = {
  /** Cor de fundo da seção acima (hex ou var(--color-*)) */
  from: string;
  /** Cor de fundo da seção abaixo */
  to: string;
};

/**
 * Costura entre duas seções: a cor "from" é desvanecida sobre a cor "to"
 * usando uma máscara com curva ease-in-out (em vez de um blend linear),
 * para a transição acelerar no meio e suavizar nas pontas.
 */
const FADE_MASK =
  "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.98) 10%, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0.02) 90%, transparent 100%)";

export default function SectionDivider({ from, to }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative h-16 md:h-24 w-full overflow-hidden"
      style={{ background: to }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: from,
          maskImage: FADE_MASK,
          WebkitMaskImage: FADE_MASK,
        }}
      />
    </div>
  );
}
