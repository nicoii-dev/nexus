"use client";

import Link from "next/link";
import Icon from "@/lib/icon";
import Reveal from "./Reveal";

const skills = [
  { name: "React & React Native", icon: "react", href: "https://react.dev/" },
  { name: "Next.js", icon: "next", href: "https://nextjs.org/" },
  { name: "TypeScript", icon: "typescript", href: "https://www.typescriptlang.org/" },
  { name: "GraphQL", icon: "graphql", href: "https://graphql.org/" },
  { name: "Tailwind CSS", icon: "tailwind", href: "https://tailwindcss.com/" },
  { name: "Laravel", icon: "laravel", href: "https://laravel.com/" },
  { name: "Node.js", icon: "node", href: "https://nodejs.org/" },
  { name: "Git", icon: "git", href: "https://git-scm.com/" },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "90%", label: "Frontend" },
  { value: "70%", label: "Backend" },
];

export default function About() {
  return (
    <Reveal as="section" id="about" className="section-pad border-t border-border/60">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-16 items-start">
        <div>
          <p className="section-tag">{`</> ABOUT`}</p>
          <h2 className="text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[.98] tracking-[-.045em]">
            Building digital
            <br />
            <span className="text-heat">products that last.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            I build robust, scalable web and mobile applications. My stack centers on React, Next.js, and TypeScript for
            polished frontends, React Native for mobile, and Laravel/Node.js for reliable backend systems.
          </p>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground/85 leading-relaxed">
            I care about clean architecture, performance, and user experience - turning business requirements into
            maintainable products that feel great to use.
          </p>

          <div className="mt-10">
            <p className="text-sm text-muted-foreground tracking-[0.2em] uppercase mb-4">Technologies</p>
            <div className="flex flex-wrap gap-3">
              {skills.map(({ name, icon, href }) => (
                <Link
                  key={name}
                  href={href}
                  target="_blank"
                  className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-4 py-2 text-base text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:text-foreground hover:-translate-y-0.5"
                >
                  <span className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors">{Icon(icon)}</span>
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 ${i % 2 === 1 ? "lg:translate-y-6" : ""}`}
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient mb-2">{s.value}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
