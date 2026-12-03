"use client";

import { GoArrowUpRight } from "react-icons/go";
import Embers from "./components/Embers";
import Main from "./components/Main";
import { NavBar } from "./components/NavBar";

const assurances = ["Production-grade code", "Modern stack", "End-to-end delivery"];

export default function Home() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main id="hero">
        <section className="relative overflow-hidden pt-[clamp(88px,12vw,168px)] pb-[clamp(72px,10vw,140px)]">
          <Embers />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-30%] left-1/2 z-0 h-[70%] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,.22),rgba(99,102,241,.06)_45%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(99,102,241,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,.03)_1px,transparent_1px)] bg-[size:72px_72px]"
          />

          <div className="relative z-[1] wrap text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-4 py-1.5 text-xs tracking-wide text-muted-foreground backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-secondary animate-pulse-glow" />
              Available for work
            </div>

            <h1 className="mx-auto max-w-[12ch] text-[clamp(3rem,8.6vw,7rem)] font-bold leading-[.96] tracking-[-.045em]">
              Software built
              <br />
              <span className="text-heat">for the real world.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.3rem)] text-muted-foreground">
              I&apos;m <span className="text-foreground font-medium">Arjohn Ely</span>, a full stack developer crafting
              modern web and mobile products with React, Next.js, TypeScript, and Laravel.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3.5">
              <a href="#projects" className="btn-primary">
                View Projects <GoArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#about" className="btn-ghost">
                About Me
              </a>
            </div>

            <ul className="mt-10 flex list-none flex-wrap justify-center gap-x-8 gap-y-3 text-[.95rem] text-muted-foreground">
              {assurances.map((a) => (
                <li key={a} className="flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4 flex-none"
                  >
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Main />
      </main>
    </div>
  );
}
