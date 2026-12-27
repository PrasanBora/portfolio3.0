import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

// Posts live in content/blog as markdown files. The file name is the URL slug:
// content/blog/my-post.md is served at /blog/my-post.
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2026-01-26 */
  date: string;
  /** ISO date of the last edit, if the post was updated after publishing */
  updated?: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  /** URL of the same post on Dev.to, if it is cross-posted there */
  devto?: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

function readPostFile(slug: string) {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));

  for (const field of ["title", "description", "date"] as const) {
    if (!data[field]) {
      throw new Error(`content/blog/${slug}.md is missing "${field}" in its frontmatter`);
    }
  }

  const words = content.trim().split(/\s+/).length;
  const meta: PostMeta = {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: toIsoDate(data.date),
    updated: data.updated ? toIsoDate(data.updated) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: data.cover ? String(data.cover) : undefined,
    coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
    devto: data.devto ? String(data.devto) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
  return { meta, content, draft: data.draft === true };
}

// YAML parses an unquoted 2026-01-26 as a Date, a quoted one as a string.
function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

/** All published posts, newest first. Posts with `draft: true` are left out. */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readPostFile(f.replace(/\.md$/, "")))
    .filter((p): p is NonNullable<typeof p> => p !== null && !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  // The slug comes from the URL, so only accept plain file-name characters.
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = readPostFile(slug);
  if (!file || file.draft) return null;

  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark-dimmed" },
      keepBackground: false,
      defaultLang: "text",
    })
    .use(rehypeStringify)
    .process(file.content);

  return { ...file.meta, html: String(html) };
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
