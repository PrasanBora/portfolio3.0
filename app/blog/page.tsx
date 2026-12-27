import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, SITE } from "@/lib/seo";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Blog — Engineering Notes by Prasan Bora",
    description: `Engineering write-ups by ${SITE.fullName}: databases, AWS, DevOps, CI/CD, and the mistakes made along the way in real production work.`,
    path: "/blog",
    keywords: [
      "Prasan Bora blog",
      "software engineering blog",
      "DevOps blog",
      "PostgreSQL",
      "AWS",
      ...SITE.keywords,
    ],
  }),
  alternates: {
    canonical: absoluteUrl("/blog"),
    types: { "application/rss+xml": absoluteUrl("/blog/rss.xml") },
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: `${SITE.fullName} — Blog`,
    author: { "@id": `${SITE.url}/#person` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.date,
    })),
  };

  return (
    <>
      <JsonLd
        id="ld-blog-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd id="ld-blog" data={blogJsonLd} />

      <div className="mx-auto max-w-6xl px-4 section-padding">
        <header className="mb-14 md:mb-20">
          <span className="eyebrow">Blog</span>
          <h1 className="section-heading mt-3">
            Notes from things I actually shipped
          </h1>
          <p className="lead mt-4 max-w-2xl">
            Write-ups from real production work — what I tried, what broke,
            and what I would do differently next time.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="text-muted-foreground">No posts yet. Check back soon.</p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2 list-none p-0 m-0">
            {posts.map((post, idx) => (
              <li key={post.slug}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-colors hover:border-primary/50">
                  {post.cover ? (
                    <div className="relative aspect-[16/7] overflow-hidden border-b border-border/60 bg-muted/30">
                      <Image
                        src={post.cover}
                        alt={post.coverAlt ?? post.title}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" aria-hidden />
                        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" aria-hidden />
                        {post.readingMinutes} min read
                      </span>
                    </div>

                    <h2 className="text-xl font-bold tracking-tight md:text-2xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="after:absolute after:inset-0 group-hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-muted-foreground leading-relaxed">
                      {post.description}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-4 pt-2">
                      <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                        {post.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary">
                        Read
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden
                        />
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
