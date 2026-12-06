import React from "react";
import Breadcrumb from "../common/Breadcrumb";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import ServiceArea from "../home/ServiceArea";
import ToolsArea from "../home/ToolsArea";
import AIWorkflowArea from "../home/AIWorkflowArea";

export default function Service() {
  return (
    <>
      <HeaderOne />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb
              title="Expertise"
              description="Practical WordPress delivery, responsive frontend implementation and AI-assisted development workflows."
            />
            <ServiceArea />
            <AIWorkflowArea />
            <ToolsArea />
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
}
