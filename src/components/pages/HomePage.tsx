"use client";

import { useState } from "react";
import { ConsultationWizard } from "@/components/site/ConsultationWizard";
import { AboutSection } from "@/components/site/AboutSection";
import { AdvantagesSection } from "@/components/site/AdvantagesSection";
import { DecisionsSection } from "@/components/site/DecisionsSection";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { ProcessSection } from "@/components/site/ProcessSection";
import { QuoteSection } from "@/components/site/QuoteSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { StickyConsultBar } from "@/components/site/StickyConsultBar";

export function HomePage() {
  const [wizardOpen, setWizardOpen] = useState(false);

  const openWizard = () => setWizardOpen(true);
  const closeWizard = () => setWizardOpen(false);

  return (
    <>
      <Header onConsult={openWizard} />
      <main>
        <Hero onConsult={openWizard} />
        <Marquee />
        <AboutSection />
        <ServicesSection />
        <AdvantagesSection />
        <ProcessSection />
        <QuoteSection />
        <DecisionsSection />
        <Footer onConsult={openWizard} />
      </main>
      <StickyConsultBar onOpenWizard={openWizard} />
      <ConsultationWizard open={wizardOpen} onClose={closeWizard} />
    </>
  );
}
