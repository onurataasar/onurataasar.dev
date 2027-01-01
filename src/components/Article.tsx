import Link from "next/link";
import { formatDate } from "@/lib/date";

interface ArticleProps {
  title: string;
  date: string;
  description?: string;
  html: string;
  back: { href: string; label: string };
  children?: React.ReactNode;
}

export function Article({ title, date, description, html, back, children }: ArticleProps) {
  return (
    <article className="wrap pt-8 pb-24">
      <div className="mx-auto max-w-[44rem]">
        <Link href={back.href} className="text-link">
          {back.label}
        </Link>
        <header className="mt-8 mb-12">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          {description && <p className="mt-5 text-xl text-muted">{description}</p>}
          <time className="mt-5 block text-muted">{formatDate(date)}</time>
          {children}
        </header>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </article>
  );
}
