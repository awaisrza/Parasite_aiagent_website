import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { MissedCalls } from "@/components/MissedCalls";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Capabilities } from "@/components/Capabilities";
import { Industries } from "@/components/Industries";
import { Integrations } from "@/components/Integrations";
import { Analytics } from "@/components/Analytics";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <MissedCalls />
        <HowItWorks />
        <ProductShowcase />
        <Capabilities />
        <Industries />
        <Integrations />
        <Analytics />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
