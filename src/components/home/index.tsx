import React from "react";
import HeroArea from "./HeroArea";
import AboutArea from "./AboutArea";
import ServiceArea from "./ServiceArea";
import TechnicalSkillsArea from "./TechnicalSkillsArea";
import AIWorkflowArea from "./AIWorkflowArea";
import ExperienceArea from "./ExperienceArea";
import AchievementsArea from "./AchievementsArea";
import PortfolioArea from "./PortfolioArea";
import AIProjectsArea from "./AIProjectsArea";
import ProfessionalValueArea from "./ProfessionalValueArea";
import ToolsArea from "./ToolsArea";
import JourneyArea from "./JourneyArea";
import ContactArea from "./ContactArea";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";

export default function Home() {
  return (
    <>
      <HeaderOne />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroArea />
            <AboutArea />
            <ServiceArea />
            <TechnicalSkillsArea />
            <AIWorkflowArea />
            <ExperienceArea />
            <AchievementsArea />
            <PortfolioArea />
            <AIProjectsArea />
            <ProfessionalValueArea />
            <ToolsArea />
            <JourneyArea />
            <ContactArea />
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
}
