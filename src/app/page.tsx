import { LandingNavbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Showcase } from "@/components/landing/showcase";
import { About } from "@/components/landing/about";
import { Faq } from "@/components/landing/faq";
import { CallToAction } from "@/components/landing/cta";
import { LandingFooter } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNavbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Showcase />
        <About />
        <Faq />
        <CallToAction />
      </main>
      <LandingFooter />
    </div>
  );
}
