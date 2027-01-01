import type { Metadata } from "next";
import { education, experiences, languages, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Onur Ata Asar'ın iş deneyimi, eğitimi ve teknik becerileri.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-6 border-t border-line py-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <h2 className="text-3xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function CVPage() {
  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Özgeçmiş</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted">
        Frontend geliştirici, bilgisayar mühendisi. Antalya.
      </p>
      <a href="/Onur-Ata-Asar-CV.pdf" target="_blank" rel="noopener noreferrer" className="button button-solid mt-8 mb-14">
        PDF olarak aç (İngilizce)
      </a>

      <Section title="Deneyim">
        <div className="space-y-12">
          {experiences.map((job) => (
            <article key={job.period}>
              <h3 className="text-2xl">
                {job.role}, {job.company}
              </h3>
              <p className="mt-2 text-muted">
                {job.period}, {job.location}
              </p>
              <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 marker:text-accent">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Eğitim">
        <h3 className="text-2xl">{education.institution}</h3>
        <p className="mt-2">{education.degree}</p>
        <p className="mt-1 text-muted">
          {education.period}, {education.location}
        </p>
      </Section>

      <Section title="Teknik beceriler">
        <dl className="space-y-4">
          {skills.map((group) => (
            <div key={group.label} className="grid gap-x-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="font-semibold">{group.label}</dt>
              <dd className="text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Diller">
        <dl className="flex flex-wrap gap-x-14 gap-y-4">
          {languages.map((l) => (
            <div key={l.name}>
              <dt className="text-xl font-semibold">{l.name}</dt>
              <dd className="text-muted">{l.level}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
