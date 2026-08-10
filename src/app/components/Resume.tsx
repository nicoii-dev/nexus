"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, Briefcase } from "lucide-react";
import { GoArrowDown } from "react-icons/go";

interface TimelineItem {
  type: "education" | "experience";
  icon: typeof GraduationCap;
  title: string;
  subtitle: string;
  period: string;
  details?: string[];
}

const timeline: TimelineItem[] = [
  {
    type: "education",
    icon: GraduationCap,
    title: "Bachelor of Science in Information Technology",
    subtitle: "Cagayan de Oro College, Philippines",
    period: "2014 - 2019",
  },
  {
    type: "experience",
    icon: Briefcase,
    title: "Tito Solutions PH Inc.",
    subtitle: "Full-stack Developer",
    period: "Mar 2025 - Aug 2026",
    details: [
      "Designed and developed a Learning Management System (LMS) using NodeJS for the backend and a modern NextJS framework for the frontend, delivering a scalable and maintainable application architecture.",
      "Integrated frontend and backend services efficiently, ensuring smooth data flow and optimized performance across the application.",
      "Implemented reusable components and clean architecture patterns to improve code readability, scalability, and long-term maintainability.",
      "Collaborated in planning features, refining requirements, and continuously improving system functionality based on user feedback and evolving product needs.",
    ],
  },
  {
    type: "experience",
    icon: Briefcase,
    title: "Fligno Software Philippines Inc.",
    subtitle: "Software Engineer",
    period: "Sep 2019 - Feb 2025",
    details: [
      "Analyzed business and user requirements to design and develop scalable software solutions, translating functional needs into detailed technical specifications.",
      "Developed, tested, and maintained responsive web and mobile applications using React.js, Next.js, Tailwind CSS, and React Native, delivering high-quality, user-friendly solutions.",
      "Optimized application performance by analyzing, refactoring, and debugging code to improve reliability, maintainability, and overall efficiency.",
      "Conducted comprehensive testing, identified and resolved software defects, and implemented fixes to ensure application stability, quality, and a seamless user experience.",
    ],
  },
  {
    type: "experience",
    icon: Briefcase,
    title: "Nibble Dev Team",
    subtitle: "Full-stack Developer/Co-Founder",
    period: "May 2022 - Dec 2023",
    details: [
      "Developed a subscription-based web application for SEO-optimized content publishing and management.",
      "Structured front-end development, ensuring a cohesive and user-friendly interface.",
      "Developed and maintained a responsive website that is usable across multiple devices.",
      "Integrated the Stripe payment gateway.",
      "Built a RESTful API using PHP Laravel.",
    ],
  },
];

export default function Resume() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="resume"
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="glass rounded-2xl p-8 sm:p-12">
        <p className="section-tag">{`</> RESUME`}</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">
          Education &{" "}
          <span className="text-gradient">Experience</span>
        </h2>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-secondary to-primary/20" />

          <div className="space-y-10">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className={`relative pl-12 transition-all duration-500 delay-[${
                  idx * 150
                }ms] ${
                  visible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4"
                }`}
              >
                <div className="absolute left-0 top-0 w-10 h-10 rounded-xl glass flex items-center justify-center border border-border/50">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>

                <div className="glass rounded-xl p-5 hover:border-primary/20 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-mono whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  {item.details && (
                    <ul className="mt-3 space-y-1.5">
                      {item.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="/Arjohn_Ely.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-all glow group"
          >
            Download Resume
            <GoArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
