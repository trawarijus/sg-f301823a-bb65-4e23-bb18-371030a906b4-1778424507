import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ProblemSolution } from "@/components/ProblemSolution";
import { TalentGrid } from "@/components/TalentGrid";
import { Timeline } from "@/components/Timeline";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO 
        title="Talenta Kids - Premium Child Development Center in Prishtina"
        description="Research-backed NTC methodology combined with Montessori principles for children ages 3-12. Build focus, confidence, and natural talents through daily structured activities."
        image="/og-image.png"
      />
      
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <TrustStrip />
          <ProblemSolution />
          <TalentGrid />
          <Timeline />
          <FAQ />
          <ContactForm />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}