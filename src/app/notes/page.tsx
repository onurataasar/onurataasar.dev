import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { getNotes } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Notlar",
  description: "Sık kullandığım komutlar ve kısa geliştirici notları.",
};

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Notlar</h1>
      <p className="mt-5 mb-12 max-w-2xl text-xl text-muted">
        Dönüp tekrar baktığım komutlar ve ayarlar.
      </p>
      <PostList items={notes} />
    </div>
  );
}
