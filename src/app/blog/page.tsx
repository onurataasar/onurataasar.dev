import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/PostList";
import { getPosts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Yazılar",
  description: "Yazılım geliştirme üzerine yazılar: mimari, DDD, Next.js ve araçlar.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Yazılar</h1>
      <p className="mt-5 mb-12 max-w-2xl text-xl text-muted">
        Yazılım geliştirirken öğrendiklerim. Daha kısa olanlar{" "}
        <Link href="/notes" className="text-link">
          notlarda
        </Link>
        .
      </p>
      {posts.length > 0 ? (
        <PostList items={posts} />
      ) : (
        <p>
          Yazılar şu an yüklenemedi. Hepsi{" "}
          <a href="https://medium.com/@onurataasar" target="_blank" rel="noopener noreferrer" className="text-link">
            Medium profilimde
          </a>
          .
        </p>
      )}
    </div>
  );
}
