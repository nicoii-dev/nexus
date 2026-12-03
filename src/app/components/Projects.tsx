"use client";

import Reveal from "./Reveal";
import { ItemInterface, ProjectItem } from "./ProjectsItem";

const projects: ItemInterface[] = [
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
    name: "Alumni App",
    description:
      "School-based tracer system for monitoring alumni career progress, with secure verification, job postings, and admin management.",
    image: "/img/ustp.png",
    github: { frontend: "https://github.com/nicoii-dev/ustp_alumni_react_web", backend: "https://github.com/nicoii-dev/ustp_alumni_laravel_api" },
    madeWith: ["react", "laravel"],
    type: "web",
    link: "https://ustp-alumni-react-web.vercel.app//",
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
        <p className="max-w-[38ch] text-muted-foreground">A few products I&apos;ve designed, built, and shipped across web and mobile.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectItem key={project.name} item={project} index={index} />
        ))}
      </div>
    </Reveal>
  );
}
