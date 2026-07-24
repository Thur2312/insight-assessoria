import Image from "next/image";
import Link from "next/link";

type LegalSection = {
  heading: string;
  body: string[];
};

type LegalPageProps = {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalPage({ title, updatedAt, intro, sections }: LegalPageProps) {
  return (
    <main className="relative min-h-screen px-4 md:px-8 py-8 md:py-10">
      <div className="max-w-container mx-auto flex items-center justify-between mb-10 md:mb-14">
        <Link
          href="/"
          className="font-heading font-bold text-xl tracking-tight text-white flex items-center gap-3"
        >
          <Image
            src="/logo-icon.png"
            alt=""
            width={48}
            height={48}
            className="w-10 h-10 md:w-12 md:h-12"
          />
          Insight Assessoria
        </Link>
        <Link
          href="/"
          className="link-underline text-[13px] font-medium text-white/75 hover:text-white transition-colors uppercase tracking-[0.1em] inline-flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Voltar para o site
        </Link>
      </div>

      <div className="max-w-container mx-auto rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative bg-[#070319]/45 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-secondary/12 blur-[110px]" />
        <div className="absolute -bottom-40 -right-24 w-96 h-96 rounded-full bg-gold/[0.06] blur-[100px]" />

        <div className="relative px-8 md:px-16 py-16 md:py-24">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              {title}
            </h1>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-10">
              Última atualização: {updatedAt}
            </p>
            <p className="text-white/70 leading-relaxed font-light mb-14 text-[15px]">
              {intro}
            </p>

            <div className="space-y-12">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-heading text-xl font-bold text-white mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.body.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-white/60 leading-relaxed font-light text-[15px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
