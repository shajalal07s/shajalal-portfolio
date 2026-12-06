import React from "react";
import Breadcrumb from "../common/Breadcrumb";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import AboutArea from "../home/AboutArea";
import TechnicalSkillsArea from "../home/TechnicalSkillsArea";
import ExperienceArea from "../home/ExperienceArea";
import JourneyArea from "../home/JourneyArea";
import ProfessionalValueArea from "../home/ProfessionalValueArea";

export default function About() {
  return (
    <>
      <HeaderOne />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb
              title="About Me"
              description="AI-assisted web developer with a strong WordPress foundation and a growing full-stack engineering path."
            />
            <AboutArea />
            <TechnicalSkillsArea />
            <ExperienceArea />
            <JourneyArea />
            <ProfessionalValueArea />
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
}
