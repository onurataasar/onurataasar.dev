import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { renderMarkdown } from "@/lib/markdown";
import { getContentBySlug, getContentList } from "@/lib/mdx";

interface Props {
  params: Promise<{ slug: string }>;
}

// Every file in content/blog is prerendered; any other slug is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentList("blog")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { meta } = await getContentBySlug("blog", (await params).slug);
  return { title: meta.title, description: meta.description };
}

export default async function LocalBlogPost({ params }: Props) {
  const { slug } = await params;
  const { meta, content } = await getContentBySlug("blog", slug);

  return (
    <Article
      title={meta.title}
      date={meta.date}
      description={meta.description}
      html={renderMarkdown(content)}
      back={{ href: "/blog", label: "Yazılar" }}
    />
  );
}
