import React from "react";
import Breadcrumb from "../common/Breadcrumb";
import PortfolioArea from "../home/PortfolioArea";
import AIProjectsArea from "../home/AIProjectsArea";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";

export default function Projects() {
  return (
    <>
      <HeaderOne />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb
              title="Projects"
              description="Live websites and product work across WordPress, e-commerce and modern full-stack development."
            />
            <PortfolioArea showAllLink={false} />
            <AIProjectsArea />
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
}
