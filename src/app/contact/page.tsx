import Contact from "@/components/contact";
import Wrapper from "@/layouts/Wrapper";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shajalal to discuss a WordPress website, modern web application or AI-assisted development project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function index() {
  return (
    <Wrapper>
      <Contact />
    </Wrapper>
  );
}
