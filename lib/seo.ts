import type { Metadata } from "next";

export const SITE = {
  name: "Prasan Bora",
  fullName: "Prasan Bora",
  role: "Software Engineer & Full Stack Developer",
  shortDescription:
    "Prasan Bora — Founding Software Engineer at Promosync. Full stack developer building web, mobile, and AI products with Next.js, React Native, NestJS, and TypeScript.",
  longDescription:
    "Prasan Bora is a software engineer and full stack developer based in New Delhi, India, and founding software engineer at Promosync. He builds multi-tenant SaaS platforms, React Native mobile apps, NestJS backends, and LLM-powered features. Explore Prasan Bora's portfolio, projects, work experience, and tech stack.",
  // Live deployment. prasanbora.app is not registered (NXDOMAIN), so canonicals,
  // sitemap, OG images and JSON-LD must not point at it. If you register the
  // domain and attach it in Vercel, change `url` and `domain` back together.
  url: "https://portfolio3-0-mocha.vercel.app",
  domain: "portfolio3-0-mocha.vercel.app",
  locale: "en_US",
  email: "prasanbora23@gmail.com",
  twitterHandle: "@prasan_bora",
  ogImage: "/opengraph-image",
  themeColor: "#0a0a0a",
  social: {
    github: "https://github.com/PrasanBora",
    linkedin: "https://www.linkedin.com/in/prasan-bora/",
    leetcode: "https://leetcode.com/u/unknown__/",
    instagram: "https://www.instagram.com/prasan_bora/",
    devto: "https://dev.to/prasan_bora",
  },
  jobTitle: "Founding Software Engineer",
  workCompany: "Promosync",
  workCompanyUrl: "https://www.promosync.ai",
  education: "Maharaja Agrasen Institute of Technology",
  location: {
    city: "New Delhi",
    country: "India",
    countryCode: "IN",
  },
  knowsAbout: [
    "Software Engineering",
    "Full Stack Development",
    "Web Development",
    "Mobile App Development",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "NestJS",
    "Express.js",
    "Prisma",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "AWS",
    "Vercel",
    "Docker",
    "Terraform",
    "CI/CD",
    "Stripe",
    "Multi-tenant Architecture",
    "PostgreSQL Row-Level Security",
    "LLM Integration",
    "LLM Evaluation",
    "Prompt Engineering",
    "OpenAI API",
    "Anthropic Claude API",
    "System Design",
    "Performance Optimization",
  ],
  keywords: [
    "Prasan Bora",
    "Prasan Bora Developer",
    "Prasan Bora Portfolio",
    "Prasan Bora Software Engineer",
    "Software Developer Prasan Bora",
    "Full Stack Developer Prasan Bora",
    "Prasan Bora Promosync",
    "Prasan Bora Chefadora",
    "Prasan Bora React Native",
    "Prasan Bora Next.js",
    "Prasan Bora India",
    "Prasan Bora projects",
    "Prasan Bora resume",
    "Prasan Bora GitHub",
    "Prasan Bora LinkedIn",
  ],
} as const;

export function absoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized === "/" ? "" : normalized}`;
}

type BuildMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  keywords?: readonly string[];
};

export function buildMetadata(input: BuildMetaInput): Metadata {
  const { title, description, path, image, type = "website", keywords } = input;
  const url = absoluteUrl(path);
  const ogImage = image ?? SITE.ogImage;
  const ogImageAbs = ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage);

  return {
    title,
    description,
    keywords: [...(keywords ?? SITE.keywords)],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url,
      siteName: SITE.fullName,
      title,
      description,
      locale: SITE.locale,
      images: [
        {
          url: ogImageAbs,
          width: 1200,
          height: 630,
          alt: `${SITE.fullName} — ${SITE.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageAbs],
      creator: SITE.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: SITE.fullName,
    alternateName: ["Prasan", "Prasan B"],
    url: SITE.url,
    image: absoluteUrl("/images/profile/profile.png"),
    jobTitle: SITE.jobTitle,
    description: SITE.longDescription,
    email: `mailto:${SITE.email}`,
    worksFor: {
      "@type": "Organization",
      name: SITE.workCompany,
      url: SITE.workCompanyUrl,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE.education,
      address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: SITE.location.countryCode },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressCountry: SITE.location.countryCode,
    },
    nationality: {
      "@type": "Country",
      name: SITE.location.country,
    },
    sameAs: [
      SITE.social.github,
      SITE.social.linkedin,
      SITE.social.leetcode,
      SITE.social.instagram,
      SITE.social.devto,
    ],
    knowsAbout: [...SITE.knowsAbout],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: `${SITE.fullName} — Portfolio`,
    description: SITE.shortDescription,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#person` },
    author: { "@id": `${SITE.url}/#person` },
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE.fullName} — Software Engineering & Full Stack Development`,
    url: SITE.url,
    image: absoluteUrl("/images/profile/profile.png"),
    description:
      "Freelance and full-time software engineering services by Prasan Bora — web apps, mobile apps, backend APIs, AI and LLM integrations, CI/CD, performance fixes, and technical consulting.",
    provider: { "@id": `${SITE.url}/#person` },
    areaServed: { "@type": "Country", name: "Worldwide" },
    serviceType: [
      "Web Application Development",
      "Mobile App Development",
      "Backend API Development",
      "AI & LLM Integration",
      "CI/CD & DevOps",
      "Performance Optimization",
      "Technical Consulting",
      "Code Review",
    ],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
