export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  repositoryUrl: string;
  caseStudyUrl?: string;
  preview: "atelier" | "slotly";
  previewLabel: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "ATELIER",
    category: "E-commerce / Front-end demonstration",
    description:
      "An editorial fashion storefront featuring product discovery, a persistent shopping bag, and a front-end-only checkout and confirmation flow.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://atelier-ecommerce-liart.vercel.app/",
    repositoryUrl: "https://github.com/P3LLATHEGR8/atelier-ecommerce",
    caseStudyUrl: "/projects/atelier",
    preview: "atelier",
    previewLabel: "Editorial storefront preview",
  },
  {
    number: "02",
    name: "SLOTLY",
    category: "Appointment booking / Front-end demonstration",
    description:
      "A responsive booking experience with searchable services, provider profiles, a multi-step appointment flow, and a browser-saved demo dashboard.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://slotly-booking-two.vercel.app/",
    repositoryUrl: "https://github.com/P3LLATHEGR8/slotly-booking",
    caseStudyUrl: "/projects/slotly",
    preview: "slotly",
    previewLabel: "Appointment booking preview",
  },
];
