import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pricing } from "@/components/sections/pricing";
import { HeroMotion } from "@/components/motion/hero-motion";
import { Reveal } from "@/components/motion/reveal";
import { SignupProvider } from "@/components/signup/signup-provider";

export default function Home() {
  return (
    <SignupProvider>
      <Header />
      <main id="main" className="flex-1">
        <HeroMotion>
          <Hero />
        </HeroMotion>
        <Reveal className="contents" as="div">
          <Features />
        </Reveal>
        <Reveal className="contents" as="div">
          <HowItWorks />
        </Reveal>
        <Reveal className="contents" start="top 80%">
          <Pricing />
        </Reveal>
        <Faq />
        <Reveal className="contents" start="top 80%">
          <FinalCta />
        </Reveal>
      </main>
      <Footer />
    </SignupProvider>
  );
}
