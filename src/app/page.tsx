import { Faq } from "@/components/sections/faq";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pricing } from "@/components/sections/pricing";
import { Reveal } from "@/components/motion/reveal";
import { SignupProvider } from "@/components/signup/signup-provider";

export default function Home() {
  return (
    <SignupProvider>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        {/* Not wrapped in Reveal: the section animates its own cards with
            framer-motion, and a second GSAP pass would fire on top of it. */}
        <FeaturesSectionWithHoverEffects />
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
