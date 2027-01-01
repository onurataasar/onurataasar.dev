import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";
import { Article } from "@/components/Article";
import { getMediumPosts, mediumSlug } from "@/lib/medium";

interface Props {
  params: Promise<{ slug: string }>;
}

async function findPost(slug: string) {
  const posts = await getMediumPosts();
  return posts.find((post) => mediumSlug(post.link) === slug);
}

export async function generateStaticParams() {
  const posts = await getMediumPosts().catch(() => []);
  return posts.map((post) => ({ slug: mediumSlug(post.link) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost((await params).slug);
  if (!post) return {};
  return { title: post.title, alternates: { canonical: post.link } };
}

export default async function MediumBlogPost({ params }: Props) {
  const post = await findPost((await params).slug);
  if (!post) notFound();

  return (
    <Article
      title={post.title}
      date={post.pubDate}
      html={DOMPurify.sanitize(post.content || post.description)}
      back={{ href: "/blog", label: "Yazılar" }}
    >
      <p className="mt-5">
        <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-link">
          Medium&apos;da oku
        </a>
      </p>
    </Article>
  );
}
