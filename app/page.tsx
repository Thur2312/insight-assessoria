import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ecosystem from "@/components/Ecosystem";
import Leadership from "@/components/Leadership";
import CTAFooter from "@/components/CTAFooter";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollReveal />
      <Navbar />
      <main className="relative">
        <Hero />
        <Leadership />
        <Ecosystem />
        <CTAFooter />
      </main>
    </>
  );
}
