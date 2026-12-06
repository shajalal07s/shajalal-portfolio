export interface Project {
  id: number;
  title: string;
  category: "WordPress" | "E-Commerce" | "Full-Stack" | "Portfolio";
  filter: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  liveUrl: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Shajalal Portfolio",
    category: "Full-Stack",
    filter: "fullstack",
    description:
      "A personal developer portfolio presenting WordPress expertise, modern frontend work and an AI-assisted development approach.",
    image: "/assets/images/projects-v2/portfolio.webp",
    imageAlt: "Shajalal Portfolio website preview",
    stack: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://shajalal-portfolio.vercel.app",
  },
  {
    id: 2,
    title: "Fashion Website",
    category: "E-Commerce",
    filter: "ecommerce",
    description:
      "A fashion-focused storefront concept with editorial imagery, product presentation and a clean responsive browsing experience.",
    image: "/assets/images/projects-v2/fashion.webp",
    imageAlt: "Fashion website project preview",
    stack: ["WordPress", "Elementor", "WooCommerce"],
    liveUrl: "https://fashion-shajalal.vercel.app",
  },
  {
    id: 3,
    title: "Jewellery Fashion",
    category: "E-Commerce",
    filter: "ecommerce",
    description:
      "A jewellery and fashion concept built around visual storytelling, elegant product sections and mobile-friendly layouts.",
    image: "/assets/images/projects-v2/jewellery.webp",
    imageAlt: "Jewellery fashion website project preview",
    stack: ["WordPress", "Elementor", "Custom CSS"],
    liveUrl: "https://jewellery-fashion.vercel.app",
  },
  {
    id: 4,
    title: "All-in-One Fashion",
    category: "E-Commerce",
    filter: "ecommerce",
    description:
      "A multi-purpose fashion website combining collections, campaign sections and product-focused page composition.",
    image: "/assets/images/projects-v2/allinone.webp",
    imageAlt: "All-in-one fashion website project preview",
    stack: ["WordPress", "Elementor", "Responsive Design"],
    liveUrl: "https://allinone-fashion.vercel.app",
  },
  {
    id: 5,
    title: "Our Shop",
    category: "E-Commerce",
    filter: "ecommerce",
    description:
      "A complete shop presentation with product listings, category structure and a layout designed for straightforward online shopping.",
    image: "/assets/images/projects-v2/shop.webp",
    imageAlt: "Our Shop e-commerce project preview",
    stack: ["WooCommerce", "WordPress", "Elementor"],
    liveUrl: "https://our-shop-shajalal.vercel.app",
  },
  {
    id: 6,
    title: "Nexora Delta Henna",
    category: "WordPress",
    filter: "wordpress",
    description:
      "A business website for a henna brand, focused on service presentation, brand visuals and an accessible responsive layout.",
    image: "/assets/images/projects-v2/henna.svg",
    imageAlt: "Nexora Delta Henna website project preview",
    stack: ["WordPress", "Elementor", "Custom CSS"],
    liveUrl: "https://nexora-delta-henna-32.vercel.app",
  },
];

export const projectFilters = [
  { label: "All Projects", value: "all" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "WordPress", value: "wordpress" },
  { label: "Full-Stack", value: "fullstack" },
];
