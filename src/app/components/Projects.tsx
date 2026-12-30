"use client";

import Reveal from "./Reveal";
import { ItemInterface, ProjectItem } from "./ProjectsItem";

const projects: ItemInterface[] = [
  {
    name: "Primacy",
    description:
      "Primacy Medica Dialysis Center provides standard hemodialysis and HDF dialysis in freestanding clinics serving Cagayan de Oro City and Misamis Oriental. Find the branch nearest you and contact them directly.",
    image: "/img/primacy.png",
    github: { frontend: "", backend: "" },
    madeWith: ["next", "react", "typescript", "tailwind"],
    type: "web",
    link: "https://primacy-medica-web.vercel.app/",
  },
  {
    name: "PeopleHub",
    description:
      "An HR platform for growing teams that brings employee records, attendance, leave, payroll, projects, and reports into a single role-based workspace with subscription plans.",
    image: "/img/Peoplehub.jpg",
    github: { frontend: "", backend: "" },
    madeWith: ["next", "react", "typescript", "tailwind"],
    type: "web",
    link: "https://people-hub-opal.vercel.app/",
  },
  {
    name: "PhALGA Mobile",
    description:
      "A modern mobile platform for communities and organizations to explore events, access documents, and participate in discussions in one app.",
    image: "/img/phalgamobile.png",
    github: { frontend: "", backend: "" },
    madeWith: ["react", "typescript", "laravel"],
    type: "mobile",
    link: "https://apps.apple.com/ph/app/phalga-mobile/id6754968119",
  },
  {
    name: "Sparc Mobile",
    description:
      "Resident platform for rent payments, maintenance requests, community events, and booking personalized services from one mobile experience.",
    image: "/img/sparc_figma.png",
    github: { frontend: "https://github.com/nicoii-dev/sparc_mobile", backend: "" },
    madeWith: ["react", "graphql", "typescript"],
    type: "mobile",
    link: "https://drive.google.com/file/d/1MgS2QLqd7TVgU-SZLs5lLBBjuaLxMl6n/view?usp=sharing",
  },
  {
    name: "News Network",
    description:
      "Subscription web app for SEO-optimized content publishing and distribution across a large network of sites and categories.",
    image: "/img/newsnetwork.png",
    github: { frontend: "https://github.com/nicoii-dev/newsnetwork", backend: "" },
    madeWith: ["react", "typescript", "laravel"],
    type: "web",
    link: "https://seodirectservice.com/",
  },
  {
    name: "JoltPay",
    description:
      "POS software for web food and goods services with pre-ordering, loyalty, notifications, and analytics for business growth.",
    image: "/img/joltpay.png",
    github: { frontend: "https://github.com/nicoii-dev/joltpay", backend: "" },
    madeWith: ["react", "next", "graphql", "typescript"],
    type: "web",
    link: "https://joltpay.com.au/",
  },
  {
    name: "Oasis Dental Call Center",
    description:
      "A dental call center platform focused on improving patient experience through collaborative and innovative digital workflows.",
    image: "/img/oasis.png",
    github: { frontend: "https://github.com/nicoii-dev/oasisdentalcallcenter", backend: "" },
    madeWith: ["react", "graphql"],
    type: "web",
    link: "https://www.oasisdentalcallcenter.com/",
  },
];

export default function Projects() {
  return (
    <Reveal as="section" id="projects" className="section-pad border-t border-border/60">
      <div className="mb-[clamp(40px,5vw,72px)] flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="section-tag">{`</> PROJECTS`}</p>
          <h2 className="text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[.98] tracking-[-.045em]">
            Selected <span className="text-heat">work</span>
          </h2>
        </div>
        <p className="max-w-[38ch] text-lg text-muted-foreground">A few products I&apos;ve designed, built, and shipped across web and mobile.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectItem key={project.name} item={project} index={index} />
        ))}
      </div>
    </Reveal>
  );
}
