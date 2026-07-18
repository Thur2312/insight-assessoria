import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ecosystem from "@/components/Ecosystem";
import Leadership from "@/components/Leadership";
import Impact from "@/components/Impact";
import CTAFooter from "@/components/CTAFooter";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollReveal />
      <Navbar />
      <main className="relative">
        <Hero />
        <SectionDivider from="#fcfdfd" to="var(--color-surface)" />
        <Ecosystem />
        <SectionDivider
          from="var(--color-surface)"
          to="var(--color-surface-variant)"
        />
        <Leadership />
        <SectionDivider
          from="var(--color-surface-variant)"
          to="var(--color-primary)"
        />
        <Impact />
        <SectionDivider from="var(--color-primary)" to="var(--color-surface)" />
        <CTAFooter />
      </main>
    </>
  );
}
