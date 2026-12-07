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
      "Designed and developed a Learning Management System (LMS) using Node.js and Next.js, implementing scalable architecture and maintainable code structures.",
      "Developed and integrated frontend and backend functionalities, ensuring seamless API communication, efficient data processing, and optimized application performance.",
      "Built reusable UI components and implemented clean architecture patterns to improve code maintainability, scalability, and development efficiency.",
      "Developed an Email Campaign Management System with features for bulk email sending, rich text editing, email previews, content validation, and audience segmentation.",
      "Integrated third-party email delivery services, including AWS SES v2 and Resend, for reliable email delivery and campaign management.",
      "Implemented email domain verification and validation workflows to support secure and reliable bulk email operations.",
      "Worked with cloud-based services and APIs to support application integrations and backend functionality.",
      "Conducted code reviews, debugging, and feature enhancements to maintain code quality and ensure application reliability.",
      "Collaborated with team members to review technical requirements, troubleshoot issues, and deliver development tasks efficiently.",
    ],
  },
  {
    type: "experience",
    title: "Fligno Software Philippines Inc.",
    subtitle: "Software Engineer",
    period: "Sep 2019 - Feb 2025",
    details: [
      "Designed, developed, and maintained responsive web and mobile applications using React.js, Next.js, React Native, and Tailwind CSS.",
      "Developed cross-platform mobile applications for Android and iOS, implementing features such as user authentication, real-time updates, push notifications, and online payment processing.",
      "Built and maintained RESTful APIs and backend integrations using Laravel, ensuring seamless communication between frontend applications and backend services.",
      "Worked on a Point-of-Sale (POS) system for the food service industry, integrating Stripe payments, GraphQL, and Redux Toolkit for efficient state management and transaction processing.",
      "Developed food ordering and management application features, supporting multiple payment methods, including online payments and Cash on Delivery (COD).",
      "Integrated Firebase Cloud Messaging to implement real-time push notifications and improve user engagement across mobile applications.",
      "Integrated third-party services and APIs, including payment gateways, to support business requirements and improve application functionality.",
      "Worked with international clients and cross-functional teams to understand project requirements, translate business needs into technical solutions, and deliver application enhancements.",
      "Improved application performance and maintainability through code refactoring, debugging, reusable component development, and adherence to development best practices.",
      "Participated in code reviews, testing, troubleshooting, and deployment activities to ensure reliable and stable application releases.",
    ],
  },
  {
    type: "experience",
    title: "Nibble Dev Team",
    subtitle: "Full-stack Developer / Co-Founder",
    period: "May 2022 - Dec 2023",
    details: [
      "Developed and maintained a subscription-based web application focused on SEO-optimized content publishing and management.",
      "Designed and implemented responsive frontend interfaces using React.js, ensuring a consistent, intuitive, and user-friendly experience across desktop, tablet, and mobile devices.",
      "Built reusable frontend components and structured application features to improve maintainability, scalability, and development efficiency.",
      "Developed and maintained RESTful APIs using PHP Laravel, handling backend business logic, data management, and frontend integration.",
      "Integrated Stripe Payment Gateway to support subscription payments, recurring billing, and payment processing.",
      "Implemented subscription-related functionalities to manage customer plans, payment transactions, and access to platform features.",
      "Collaborated with the development team and international stakeholders to translate business requirements into functional and maintainable solutions.",
      "Improved application performance, responsiveness, and SEO through frontend optimization, debugging, and code quality improvements.",
    ],
  },
];

export default function Resume() {
  return (
    <Reveal
      as="section"
      id="resume"
      className="section-pad border-t border-border/60"
    >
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
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/25 hover:-translate-y-0.5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-base text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 self-start rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-sm text-primary">
                      {item.period}
                    </span>
                  </div>
                  {item.details && (
                    <ul className="mt-4 space-y-2">
                      {item.details.map((d, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-base text-muted-foreground leading-relaxed"
                        >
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
