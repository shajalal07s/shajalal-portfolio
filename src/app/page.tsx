import React from "react";
import type { Metadata } from "next";
import Home from "@/components/home";
import Wrapper from "@/layouts/Wrapper";

export const metadata: Metadata = {
  title: "Shajalal — AI-Assisted Web Developer | WordPress & Full-Stack",
  description:
    "Portfolio of Shajalal, an AI-assisted web developer combining 2.5+ years of WordPress and Elementor experience with modern full-stack development and practical AI-assisted workflows.",
  alternates: {
    canonical: "/",
  },
};

export default function index() {
  return (
    <Wrapper>
      <Home />
    </Wrapper>
  );
}
