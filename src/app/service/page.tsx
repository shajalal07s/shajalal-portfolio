import Service from "@/components/service";
import Wrapper from "@/layouts/Wrapper";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Shajalal's expertise covers AI-assisted web development, WordPress and Elementor delivery, responsive frontend implementation and growing full-stack capability.",
  alternates: {
    canonical: "/service",
  },
};

export default function index() {
  return (
    <Wrapper>
      <Service />
    </Wrapper>
  );
}
