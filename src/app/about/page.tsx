import About from "@/components/about";
import Wrapper from "@/layouts/Wrapper";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Shajalal: an AI-assisted web developer with a strong WordPress and Elementor foundation, practical client delivery experience and a growing full-stack engineering path.",
  alternates: {
    canonical: "/about",
  },
};

export default function index() {
  return (
    <Wrapper>
      <About />
    </Wrapper>
  );
}
