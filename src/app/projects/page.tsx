import type { Metadata } from "next";
import { ProjectShot } from "@/components/ProjectShot";
import { ideas, projects, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Onur Ata Asar'ın kendi fikirleri ve ekibiyle geliştirdiği web uygulamaları.",
};

function Group({ title, items }: { title: string; items: Project[] }) {
  return (
    <section className="mt-16">
      <h2 className="mb-10 text-4xl sm:text-5xl">{title}</h2>
      {items.map((p) => (
        <article key={p.title} className="reveal grid gap-x-14 gap-y-8 border-t border-line py-12 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl sm:text-4xl">{p.title}</h3>
            <p className="mt-2 font-semibold text-accent">{p.kind}</p>
            {p.image && (
              <div className="mt-8">
                <ProjectShot image={p.image} sizes="(min-width: 64rem) 36rem, 92vw" />
              </div>
            )}
          </div>
          <div>
            <p className="text-xl">{p.summary}</p>
            {p.bullets.length > 0 && (
              <ul className="mt-6 list-disc space-y-3 pl-5 text-muted marker:text-accent">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            <p className="mt-6 font-medium">{p.tech.join(", ")}</p>
            {p.link && (
              <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="text-link mt-4 inline-block">
                {p.link.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Projeler</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted">
        Önce kendi merakımdan çıkanlar, sonra işte ekiple birlikte yaptıklarımız.
      </p>
      <Group title="Kendi fikirlerim" items={ideas} />
      <Group title="Ekiple yaptıklarım" items={projects} />
    </div>
  );
}
