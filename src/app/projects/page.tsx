import Projects from "@/components/projects";
import Wrapper from "@/layouts/Wrapper";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore live website projects by Shajalal, including WordPress and Elementor builds, e-commerce concepts and modern full-stack work.",
  alternates: {
    canonical: "/projects",
  },
};

export default function index() {
  return (
    <Wrapper>
      <Projects />
    </Wrapper>
  );
}
