"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CareerTimelineFixed } from "@/components/about/career-timeline-fixed";
import { ExternalLink, FileText, Trophy } from "lucide-react";

const recentWork = [
  "Founding engineer at Promosync: promotion planning and compliance SaaS for FMCG suppliers selling into major Australian retailers",
  "Retailer integrations (7-Eleven, Ampol, BP, Foodland and more) that export plans byte-for-byte and verify compliance from confirmation files",
  "Multi-tenant isolation on PostgreSQL Row-Level Security, with security tests to back it up",
  "The Promosync strategy plan and an MCP (Model Context Protocol) server, delivered with data security maintained throughout",
  "Cooking Mode and Adora at Chefadora: AI cooking and recipe-discovery assistants for 100K+ monthly users",
  "A Stripe subscription platform for recurring billing across international markets",
  "An LLM-as-a-Judge framework to benchmark prompt quality before it hits production",
  "CI/CD on Docker, AWS and Terraform that cut deploy time by 70%, and React Native startup time down 40%",
];

const achievements = [
  "Solved 950+ data structures & algorithms problems; LeetCode global contest rank 363, rating 1750+",
  "Hacktoberfest 2024: multiple merged pull requests focused on performance and scalability fixes",
  "HackerRank Problem Solving certifications (Basic and Intermediate)",
];

export default function AboutClient() {
  return (
    <article className="mx-auto w-full max-w-5xl px-4 section-padding md:px-6">
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 md:mb-16">
        <span className="eyebrow">About</span>
        <h1 className="section-heading mt-3">
          Prasan Bora — Software Engineer
        </h1>
        <div className="mt-6 text-pretty text-muted-foreground md:text-lg space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}>
            Full stack. React Native on mobile, Next.js on the web, NestJS and
            Prisma on the backend, LLMs where they earn their place — whatever
            the problem actually needs. Based in New Delhi.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}>
            Recent work:
          </motion.p>
          <div>
            <ul className="list-disc pl-5 leading-relaxed space-y-1">
              {recentWork.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}>
            Before all this — an internship, PR lead for a college club, 950+
            LeetCode problems, and a pile of side projects. Still adding to
            that pile.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}>
            Mostly I just like shipping things that work.
          </motion.p>
        </div>
      </motion.header>

      <section className="mt-10" aria-labelledby="writing-heading">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}>
          <Card>
            <CardHeader>
              <CardTitle id="writing-heading">Writing</CardTitle>
            </CardHeader>
            <CardContent>
              <Link
                href="https://dev.to/prasan_bora/upgrading-postgresql-13-to-17-on-aws-rds-with-minimal-downtime-29eo"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-4 -m-4 rounded-xl transition-colors hover:bg-muted/50">
                <div className="shrink-0 p-3 rounded-lg bg-primary/10 text-primary">
                  <FileText className="size-5" aria-hidden />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    Upgrading PostgreSQL 13 to 17 on AWS RDS with Minimal Downtime
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    A practical guide on upgrading PostgreSQL on AWS RDS while keeping downtime to a minimum.
                  </p>
                  <span className="inline-flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    dev.to
                    <ExternalLink className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="mt-10" aria-labelledby="career-heading">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}>
          <Card>
            <CardHeader>
              <CardTitle id="career-heading">Where I&apos;ve been</CardTitle>
            </CardHeader>
            <CardContent>
              <CareerTimelineFixed
                items={[
                  {
                    title: "Founding Software Engineer",
                    org: "Promosync",
                    period: "Jul 2026 – Present",
                    summary:
                      "Building and scaling a promotion planning and compliance B2B SaaS platform for FMCG suppliers selling into major Australian retailers.",
                    achievements: [
                      "Built retailer integrations for 7-Eleven, Ampol, BP, Foodland and others: exporting promotion plans that match each retailer's submission format byte-for-byte, and parsing confirmation files to verify compliance",
                      "Implemented multi-tenant database isolation with PostgreSQL Row-Level Security (RLS), alongside rigorous security testing",
                      "Developed a versioned change-request workflow with audit logging and visual compare views",
                      "Delivered the strategy plan and the MCP (Model Context Protocol) server for Promosync, maintaining data security throughout",
                      "Introduced AI-assisted workflows using Claude Code for automated code review and test-first development",
                    ],
                  },
                  {
                    title: "Software Developer",
                    org: "Chefadora",
                    period: "Nov 2024 – Jul 2026",
                    summary:
                      "AI-powered recipe platform serving 100K+ monthly active users across 180+ countries.",
                    achievements: [
                      "Architected and launched a global subscription and payment platform on Stripe, enabling recurring billing across multiple international markets",
                      "Led end-to-end development of Cooking Mode, an AI-powered real-time cooking assistant delivering guided, step-by-step recipe experiences",
                      "Built Adora, an AI conversational assistant for personalized recipe discovery, cooking guidance and user engagement",
                      "Developed an LLM evaluation framework using LLM-as-a-Judge techniques to benchmark prompt quality and improve production AI workflows",
                      "Integrated Google Analytics, Google Search Console and PostHog for product analytics and SEO monitoring, and partnered closely with the founders to turn product vision into customer-facing features",
                    ],
                  },
                  {
                    title: "Software Developer",
                    org: "Zarle Infotech",
                    period: "Nov 2024 – Jul 2026",
                    summary:
                      "Full-stack engineering across backend, infrastructure and mobile. Hybrid, Noida.",
                    achievements: [
                      "Architected backend infrastructure for core product features: database schemas, API contracts, caching strategies, and an AI-powered data ingestion platform that automated creator content collection",
                      "Built CI/CD pipelines and infrastructure automation with Docker, AWS and Terraform, cutting deployment time by 70%",
                      "Set up standardized dev and staging environments with automated E2E testing workflows to reduce regressions",
                      "Built and enhanced React Native apps: optimized rendering, reduced startup time by 40%, and improved stability across Android and iOS",
                    ],
                  },
                  {
                    title: "Web Developer (Intern)",
                    org: "CantiLever.in",
                    period: "Aug 2024",
                    summary:
                      "Collaborated with team to design and develop full-stack web applications using the MERN stack.",
                    achievements: [
                      "Built full-stack apps with MongoDB, Express.js, React, and Node.js",
                    ],
                  },
                  {
                    title: "Head of Public Relations",
                    org: "MAIT Alumni Cell",
                    period: "May 2023 – Jun 2024",
                    summary:
                      "Led the PR team overseeing Public Relations, design projects, content creation, and social media management.",
                    achievements: [
                      "Directed team efforts to shape institute communications to the community",
                      "Managed social media platforms and built an interactive online space for alumni",
                    ],
                  },
                  {
                    title: "Design Team Member",
                    org: "MAIT Alumni Cell",
                    period: "Jan 2023 – Jan 2024",
                    summary:
                      "Created social posts, event assets, and coordinated cross‑team design integrations.",
                    achievements: [
                      "Created eye-catching posts for social media with mobile-friendly designs",
                      "Designed invitations and banners for alumni events",
                      "Worked closely with marketing, communication, and events teams for seamless design integration",
                    ],
                  },
                  {
                    title: "Campus Ambassador",
                    org: "Shaastra, IIT Madras",
                    period: "Dec 2021 – Feb 2022",
                    summary:
                      "Organized campus events and managed social media outreach to drive engagement.",
                    achievements: [
                      "Organized campus-wide promotional events, workshops, and informational sessions",
                      "Leveraged social media to drive increased online visibility and engagement for Shaastra",
                    ],
                  },
                  {
                    title: "Operations Intern",
                    org: "Jacq",
                    period: "Nov 2021 – Jan 2022",
                    summary:
                      "Hands‑on with e-commerce ops, WordPress site management, and product onboarding.",
                    achievements: [
                      "Gained insights into e-commerce, marketing, and cloth printing operations",
                      "Managed WordPress backend — adding products and optimizing user experience",
                    ],
                  },
                  {
                    title: "B.Tech",
                    org: "Maharaja Agrasen Institute of Technology, Delhi",
                    period: "Jul 2020 – Jul 2024",
                    summary: "Bachelor of Technology. CGPA: 8.6.",
                  },
                ]}
              />
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="mt-10" aria-labelledby="achievements-heading">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}>
          <Card>
            <CardHeader>
              <CardTitle id="achievements-heading">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {achievements.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed md:text-base">
                    <Trophy className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </article>
  );
}
