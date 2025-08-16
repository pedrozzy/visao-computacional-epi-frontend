import { BackToTop } from "@/components/back-to-top";
import {
  DemoSection,
  HeroSection,
  FeaturesSection,
  SimulationPreview,
  CtaSection,
  FooterSection,
  ArchitectureSection,
  CostSimulationSection,
  CircleWhySection,
  HowWorksSection,
  ProblemSection,
  RequirementsSection,
  ScalabilitySection,
  SquadSection,
  StakeholderSection,
  ValueSection,
} from "./sections";

export const TemplateWs = () => {
  return (
    <>
      <BackToTop />
      <HeroSection />
      <ProblemSection />
      <CircleWhySection />
      <ValueSection />
      <HowWorksSection />
      <RequirementsSection />
      <ArchitectureSection />
      <ScalabilitySection />
      <CostSimulationSection />
      <StakeholderSection />
      <FeaturesSection />
      <SimulationPreview />
      <DemoSection />
      <SquadSection />
      <CtaSection />
      <FooterSection />
    </>
  );
};
