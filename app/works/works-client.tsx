"use client";

import { motion } from "framer-motion";
import { WorkCard } from "@/components/works/work-card";

export default function WorksClient() {
  return (
    <article className="mx-auto max-w-6xl px-4 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12 md:mb-16">
        <span className="eyebrow">Work</span>
        <h1 className="section-heading mt-3">
          Selected work
        </h1>
        <p className="lead mt-4 max-w-2xl">
          Products I&apos;ve shipped — B2B SaaS, AI platforms, client sites,
          a bit of e-commerce.
        </p>
      </motion.div>

      <section className="space-y-12" aria-label="Featured client and product work">
        <WorkCard
          imageSrc="/images/works/promosync-hero.svg"
          imageAlt="Promosync — promotion planning and compliance platform"
          eyebrow="B2B SaaS · 2026–Present"
          title="Promosync"
          subtitle="Promotion planning & compliance platform"
          description="Founding engineer on a platform that helps FMCG suppliers plan promotions and stay compliant with major Australian retailers. Built the retailer integrations for 7-Eleven, Ampol, BP, Foodland and others: exports that match each retailer's submission format byte-for-byte, and parsers that read confirmation files to verify compliance. Multi-tenant isolation runs on PostgreSQL Row-Level Security with dedicated security testing, and a versioned change-request workflow ships with audit logging and visual compare views. Also delivered the strategy plan and an MCP (Model Context Protocol) server, with data security maintained throughout."
          ctaHref="https://www.promosync.ai/"
          ctaLabel="Visit Promosync"
          tags={["PostgreSQL", "Row-Level Security", "Retailer Integrations", "Audit Logging", "MCP", "Claude Code"]}
        />
        <WorkCard
          imageSrc="/images/works/chefadora-hero.png"
          imageAlt="Chefadora — AI cooking assistant app"
          eyebrow="AI Platform · 2024–2026"
          title="Chefadora"
          subtitle="AI-powered recipe platform · 100K+ monthly users, 180+ countries"
          description="Led Cooking Mode end-to-end, a real-time assistant that guides you through a recipe step by step. Built Adora, the conversational assistant for recipe discovery, and an LLM-as-a-Judge evaluation framework to benchmark prompt quality. Architected the global Stripe subscription platform, the backend and data-ingestion pipeline, and CI/CD that cut deploy time by 70%. On mobile, cut React Native startup time by 40%."
          ctaHref="https://www.chefadora.com/cooking-ai"
          ctaLabel="See the product"
          tags={["React Native", "Next.js", "Node.js", "Stripe", "LLM Evals", "AWS", "Terraform"]}
        />
        <WorkCard
          imageSrc="/images/projects/physio-hero.png"
          imageAlt="Korperheil — physiotherapy clinic website"
          eyebrow="Client Work · 2025"
          title="Korperheil"
          subtitle="Physiotherapy clinic website"
          description="Production-ready site for a physio clinic, with a blog, an appointment-booking system and a responsive UI. Built for Core Web Vitals, accessibility, and turning visitors into booked appointments."
          ctaHref="https://korperheil.com"
          ctaLabel="Visit site"
          tags={["Next.js", "Tailwind CSS", "SEO"]}
        />
        <WorkCard
          imageSrc="/images/works/himalayan-valley-hero.png"
          imageAlt="Himalayan Valley — premium tea e-commerce site"
          eyebrow="E-Commerce · 2025"
          title="Himalayan Valley"
          subtitle="Premium tea e-commerce platform"
          description="Full-stack e-commerce build for a Himalayan tea brand — SSR product catalog for SEO, cart and checkout, plus a headless-CMS-powered blog (TeaTales). Lazy-loaded images and edge caching to keep Core Web Vitals green."
          ctaHref="https://www.himalayanvalleyproduct.com/"
          ctaLabel="Visit site"
          tags={["Next.js", "TypeScript", "Tailwind CSS", "Stripe"]}
        />
      </section>
    </article>
  );
}
