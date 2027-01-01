import { getContentList } from "./mdx";
import { getMediumPosts } from "./medium";
import { parseDate } from "./date";

export interface Writing {
  href: string;
  title: string;
  description: string;
  date: string;
  source: "Medium" | "Blog" | "Not";
}

function toPlainText(html: string): string {
  const text = html
    .replace(/<figcaption[\s\S]*?<\/figcaption>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 160 ? text.slice(0, 160).trimEnd() + "…" : text;
}

const newestFirst = (a: Writing, b: Writing) =>
  parseDate(b.date).getTime() - parseDate(a.date).getTime();

export async function getPosts(): Promise<Writing[]> {
  const [local, medium] = await Promise.all([
    getContentList("blog"),
    // A Medium outage or rate limit must not take our own pages down.
    getMediumPosts().catch(() => []),
  ]);
  return [
    ...medium.map((p) => ({
      href: p.link,
      title: p.title,
      description: toPlainText(p.description),
      date: p.pubDate,
      source: "Medium" as const,
    })),
    ...local.map((p) => ({
      href: `/blog/local/${p.slug}`,
      title: p.title,
      description: p.description,
      date: p.date,
      source: "Blog" as const,
    })),
  ].sort(newestFirst);
}

export async function getNotes(): Promise<Writing[]> {
  const notes = await getContentList("notes");
  return notes
    .map((n) => ({
      href: `/notes/${n.slug}`,
      title: n.title,
      description: n.description,
      date: n.date,
      source: "Not" as const,
    }))
    .sort(newestFirst);
}

export async function getLatest(count: number): Promise<Writing[]> {
  const [posts, notes] = await Promise.all([getPosts(), getNotes()]);
  return [...posts, ...notes].sort(newestFirst).slice(0, count);
}
