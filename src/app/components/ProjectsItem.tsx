"use client";

import Icon from "@/lib/icon";
import Link from "next/link";
import { GoArrowUpRight, GoRepo } from "react-icons/go";

interface GithubInterface { frontend: string; backend: string; }

export interface ItemInterface {
  name: string;
  description: string;
  image: string;
  github: GithubInterface;
  madeWith: string[];
  type: "mobile" | "web";
  link: string;
}

interface ProjectInterface { item: ItemInterface; index: number; }

export const ProjectItem = ({ item, index }: ProjectInterface) => {
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_80px_-30px_rgba(99,102,241,.35)]"
      style={{ transitionDelay: `${Math.min(index, 4) * 60}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
        <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/5" />

        <div className="absolute left-4 top-4">
          <span className="rounded-full border border-border/70 bg-background/70 px-3 py-1 font-mono text-sm uppercase tracking-[.16em] text-muted-foreground backdrop-blur">
            {item.type}
          </span>
        </div>

        {item.link && item.link !== "#" && (
          <Link
            href={item.link}
            target="_blank"
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-sm font-medium text-foreground opacity-0 backdrop-blur transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 hover:border-primary/40"
          >
            {item.type === "mobile" ? "App" : "Live"} <GoArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className="p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {item.madeWith.map((tech) => (
            <span key={tech} className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/40 px-2.5 py-1 text-sm text-muted-foreground">
              <span className="h-4 w-4">{Icon(tech)}</span>
              {tech}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {item.name}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground line-clamp-3">{item.description}</p>

        {(item.github.frontend || item.github.backend) && (
          <div className="mt-5 flex items-center gap-4 border-t border-border/60 pt-4">
            {item.github.frontend && (
              <Link href={item.github.frontend} target="_blank" className="inline-flex items-center gap-1.5 text-base text-muted-foreground hover:text-foreground transition-colors">
                <GoRepo className="h-5 w-5" /> Frontend
              </Link>
            )}
            {item.github.backend && (
              <Link href={item.github.backend} target="_blank" className="inline-flex items-center gap-1.5 text-base text-muted-foreground hover:text-foreground transition-colors">
                <GoRepo className="h-5 w-5" /> Backend
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
