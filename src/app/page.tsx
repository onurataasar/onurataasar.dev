import Link from "next/link";
import { Bougainvillea } from "@/components/Bougainvillea";
import { PostList } from "@/components/PostList";
import { ProjectShot } from "@/components/ProjectShot";
import { Scene } from "@/components/Scene";
import { projects } from "@/lib/projects";
import { about, EMAIL, skills, socials } from "@/lib/site";
import { getLatest } from "@/lib/writing";

export default async function Home() {
  const latest = await getLatest(4);
  const [lead, ...featured] = projects.filter((p) => p.image).slice(0, 5);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-copy">
          <h1 className="text-[clamp(3rem,8vw,6.25rem)] font-extrabold">Merhaba, ben Onur.</h1>
          <p className="mt-5 max-w-[38rem] text-xl font-medium sm:text-2xl sm:leading-normal">
            Antalya&apos;da yaşayan bir frontend geliştiriciyim. Ledbim&apos;de React, Next.js ve
            TypeScript ile web uygulamaları geliştiriyorum.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="button button-solid">
              Projelere bak
            </Link>
            <a href={`mailto:${EMAIL}`} className="button button-outline">
              E-posta gönder
            </a>
          </div>
        </div>
        <div className="hero-view">
          <Scene />
          <Bougainvillea />
        </div>
      </section>

      <section className="wrap py-20 sm:py-28">
        <h2 className="reveal text-4xl sm:text-5xl">Projeler</h2>
        <article className="reveal mt-10 grid items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <ProjectShot image={lead.image!} sizes="(min-width: 64rem) 44rem, 92vw" />
          <div>
            <h3 className="text-3xl sm:text-4xl">{lead.title}</h3>
            <p className="mt-2 font-semibold text-accent">{lead.kind}</p>
            <p className="mt-4 text-lg text-muted">{lead.summary}</p>
            <p className="mt-4">{lead.tech.join(", ")}</p>
          </div>
        </article>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featured.map((p) => (
            <article key={p.title} className="reveal">
              <ProjectShot image={p.image!} sizes="(min-width: 48rem) 36rem, 92vw" />
              <h3 className="mt-6 text-2xl sm:text-3xl">{p.title}</h3>
              <p className="mt-2 font-semibold text-accent">{p.kind}</p>
              <p className="mt-3 text-muted">{p.summary}</p>
            </article>
          ))}
        </div>
        <p className="mt-14">
          <Link href="/projects" className="text-link">
            Tüm projeler ve ayrıntıları
          </Link>
        </p>
      </section>

      <section className="bg-soft py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <h2 className="text-4xl sm:text-5xl">Hakkımda</h2>
            {about.map((text) => (
              <p key={text} className="mt-6 max-w-[38rem] text-lg">
                {text}
              </p>
            ))}
            <p className="mt-6">
              <Link href="/cv" className="text-link">
                Özgeçmişim
              </Link>
            </p>
          </div>
          <dl className="reveal self-end">
            {skills.map((group) => (
              <div key={group.label} className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="font-semibold">{group.label}</dt>
                <dd className="text-muted">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-20 sm:py-28">
        <h2 className="reveal mb-10 text-4xl sm:text-5xl">Son yazılar</h2>
        <PostList items={latest} as="h3" />
        <p className="mt-8 flex gap-8">
          <Link href="/blog" className="text-link">
            Tüm yazılar
          </Link>
          <Link href="/notes" className="text-link">
            Tüm notlar
          </Link>
        </p>
      </section>

      <section className="bg-band text-band-ink">
        <div className="wrap reveal py-20 sm:py-28">
          <h2 className="text-4xl sm:text-5xl">Bir projen mi var? Konuşalım.</h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block text-[clamp(1.35rem,5vw,3rem)] font-semibold tracking-tight underline decoration-2 underline-offset-[0.2em] hover:text-band-muted"
          >
            {EMAIL}
          </a>
          <p className="mt-6 text-band-muted">
            {socials.map((s, i) => (
              <span key={s.label}>
                {i > 0 && (i === socials.length - 1 ? " ve " : ", ")}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-band-ink">
                  {s.label}
                </a>
              </span>
            ))}{" "}
            üzerinden de ulaşabilirsin.
          </p>
        </div>
      </section>
    </>
  );
}
