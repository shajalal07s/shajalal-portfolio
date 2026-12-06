import "../styles/index.css";
import type { Metadata } from "next";
import { Oswald, Poppins } from "next/font/google";
import { profile } from "@/data/profile";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const poppinsItalic = Poppins({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-poppins-italic",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.portfolio),
  title: {
    default: "Shajalal — AI-Assisted Web Developer | WordPress & Full-Stack",
    template: "%s | Shajalal",
  },
  description:
    "Shajalal is an AI-assisted web developer with 2.5+ years of WordPress experience, specializing in Elementor, responsive websites and modern full-stack development with React, Next.js, NestJS and PostgreSQL.",
  keywords: [
    "Shajalal",
    "AI-Assisted Web Developer",
    "WordPress Developer",
    "Elementor Developer",
    "Frontend Developer",
    "Next.js Developer",
    "NestJS",
    "Full-Stack Developer",
    "Web Developer Bangladesh",
  ],
  authors: [{ name: "Shajalal", url: profile.portfolio }],
  creator: "Shajalal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Shajalal — AI-Assisted Web Developer",
    title: "Shajalal — AI-Assisted Web Developer | WordPress & Full-Stack",
    description:
      "WordPress and Elementor expertise, modern frontend development and an AI-assisted workflow for building practical digital experiences.",
    images: [
      {
        url: "/assets/images/profile/shajalal-about.webp",
        width: 900,
        height: 900,
        alt: "Shajalal, AI-assisted web developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shajalal — AI-Assisted Web Developer",
    description:
      "WordPress and Elementor expertise, modern frontend development and an AI-assisted workflow.",
    images: ["/assets/images/profile/shajalal-about.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.portfolio,
  jobTitle: profile.role,
  description:
    "AI-assisted web developer specializing in WordPress and Elementor, with a growing full-stack engineering practice in React, Next.js, NestJS, Prisma and PostgreSQL.",
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "WordPress",
    "Elementor",
    "WooCommerce",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "AI-assisted development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${poppinsItalic.variable} ${oswald.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
