"use client";

import { GraduationCap, Briefcase } from "lucide-react";
import { GoArrowDown } from "react-icons/go";
import Reveal from "./Reveal";

interface TimelineItem {
  type: "education" | "experience";
  title: string;
  subtitle: string;
  period: string;
  details?: string[];
}

const timeline: TimelineItem[] = [
  {
    type: "education",
    title: "Bachelor of Science in Information Technology",
    subtitle: "Cagayan de Oro College, Philippines",
    period: "2014 - 2019",
  },
  {
    type: "experience",
    title: "Tito Solutions PH Inc.",
    subtitle: "Full-stack Developer",
    period: "Mar 2025 - Aug 2026",
    details: [
      "Designed and developed a Learning Management System using Node.js and Next.js with a scalable architecture.",
      "Integrated frontend and backend services for smooth data flow and optimized performance.",
      "Implemented reusable components and clean architecture patterns for maintainability.",
    ],
  },
  {
    type: "experience",
    title: "Fligno Software Philippines Inc.",
    subtitle: "Software Engineer",
    period: "Sep 2019 - Feb 2025",
    details: [
      "Built and maintained responsive web and mobile apps with React, Next.js, Tailwind, and React Native.",
      "Optimized performance through refactoring, debugging, and code quality improvements.",
      "Collaborated on requirements, testing, and delivery of stable user-facing features.",
    ],
  },
  {
    type: "experience",
    title: "Nibble Dev Team",
    subtitle: "Full-stack Developer / Co-Founder",
    period: "May 2022 - Dec 2023",
    details: [
      "Developed a subscription-based SEO content publishing platform.",
      "Integrated Stripe payments and built RESTful APIs with PHP Laravel.",
    ],
  },
];

export default function Resume() {
  return (
    <Reveal as="section" id="resume" className="section-pad border-t border-border/60">
      <div className="mb-[clamp(40px,5vw,72px)] flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="section-tag">{`</> RESUME`}</p>
          <h2 className="text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[.98] tracking-[-.045em]">
            Education &amp; <span className="text-heat">Experience</span>
          </h2>
        </div>
        <a href="/ArjohnEly.pdf" download className="btn-ghost">
          Download Resume <GoArrowDown className="h-4 w-4" />
        </a>
      </div>

      <div className="relative">
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary/60 to-transparent" />
        <div className="space-y-8">
          {timeline.map((item, idx) => {
            const Icon = item.type === "education" ? GraduationCap : Briefcase;
            return (
              <article key={idx} className="relative pl-14">
                <div className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-xl border border-border/70 bg-card/80 backdrop-blur">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/25 hover:-translate-y-0.5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                    </div>
                    <span className="inline-flex shrink-0 self-start rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                      {item.period}
                    </span>
                  </div>
                  {item.details && (
                    <ul className="mt-4 space-y-2">
                      {item.details.map((d, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
