import { BackgroundFX } from "@/components/site/background";
import { CTA } from "@/components/site/cta";
import { Ecosystem } from "@/components/site/ecosystem";
import { FAQ } from "@/components/site/faq";
import { Features } from "@/components/site/features";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Products } from "@/components/site/products";
import { Stats } from "@/components/site/stats";

export default function Home() {
  return (
    <>
      <BackgroundFX />
      <Navbar />
      <main className="relative flex-1">
        <Hero />
        <Ecosystem />
        <Features />
        <Products />
        <Stats />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
