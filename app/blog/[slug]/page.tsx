import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MessageSquare } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, SITE } from "@/lib/seo";
import { formatPostDate, getAllPosts, getPost } from "@/lib/blog";

type Params = { params: Promise<{ slug: string }> };

// Every post is rendered to static HTML at build time; unknown slugs are 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const base = buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: "article",
    keywords: [...post.tags, SITE.fullName],
  });

  return {
    ...base,
    authors: [{ name: SITE.fullName, url: SITE.url }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [SITE.fullName],
      tags: post.tags,
      // The cover is the post's own image, so describe it rather than reuse
      // the site-wide alt text and 1200x630 size from buildMetadata.
      images: post.cover
        ? [{ url: absoluteUrl(post.cover), alt: post.coverAlt ?? post.title }]
        : base.openGraph?.images,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: post.cover ? absoluteUrl(post.cover) : absoluteUrl(SITE.ogImage),
    keywords: post.tags.join(", "),
    inLanguage: "en",
    author: { "@id": `${SITE.url}/#person` },
    publisher: { "@id": `${SITE.url}/#person` },
  };

  return (
    <>
      <JsonLd
        id="ld-post-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd id="ld-post" data={postJsonLd} />

      <article className="mx-auto max-w-3xl px-4 section-padding-sm">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All posts
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl lg:leading-[1.1]">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>
              By{" "}
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                {SITE.fullName}
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden />
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden />
              {post.readingMinutes} min read
            </span>
          </div>

          {post.tags.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2 list-none p-0">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {post.cover ? (
          <div className="relative mt-10 aspect-[16/7] overflow-hidden rounded-2xl border border-border/60 bg-muted/30">
            <Image
              src={post.cover}
              alt={post.coverAlt ?? post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div
          className="blog-prose mt-10"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <footer className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          {post.devto ? (
            <a
              href={post.devto}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <MessageSquare className="h-4 w-4" aria-hidden />
              Questions or comments? Join the discussion on Dev.to
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <MessageSquare className="h-4 w-4" aria-hidden />
              Questions? Get in touch
            </Link>
          )}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All posts
          </Link>
        </footer>
      </article>
    </>
  );
}
