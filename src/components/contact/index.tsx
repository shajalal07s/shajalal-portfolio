import React from "react";
import HeaderOne from "@/layouts/headers/HeaderOne";
import Breadcrumb from "../common/Breadcrumb";
import ContactArea from "../home/ContactArea";
import FooterOne from "@/layouts/footers/FooterOne";

export default function Contact() {
  return (
    <>
      <HeaderOne />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Breadcrumb
              title="Say Hello"
              description="Have a project, a role or an idea in mind? Start the conversation below."
            />
            <ContactArea />
          </main>
          <FooterOne />
        </div>
      </div>
    </>
  );
}
