import Link from "next/link";
import type { Writing } from "@/lib/writing";
import { formatDate } from "@/lib/date";

export function PostList({ items, as: Heading = "h2" }: { items: Writing[]; as?: "h2" | "h3" }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => {
        const external = item.source === "Medium";
        return (
          <li key={item.href} className="reveal">
            <Link
              href={item.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <p className="text-base text-muted md:pt-0.5">
                <time>{formatDate(item.date)}</time>
                <span className="md:block">
                  <span className="md:hidden">, </span>
                  {external ? "Medium'da" : item.source}
                </span>
              </p>
              <div className="max-w-3xl">
                <Heading className="text-xl group-hover:text-accent sm:text-2xl">{item.title}</Heading>
                <p className="mt-2 text-muted">{item.description}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
