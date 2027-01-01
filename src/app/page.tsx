import Image from "next/image";
import Link from "next/link";
import { Bougainvillea } from "@/components/Bougainvillea";
import { InkdashDemo } from "@/components/InkdashDemo";
import { PostList } from "@/components/PostList";
import { ProjectShot } from "@/components/ProjectShot";
import { Scene } from "@/components/Scene";
import { Vignette } from "@/components/Vignette";
import { getChannels, shortUrl } from "@/lib/channels";
import { ideas, projects } from "@/lib/projects";
import { about, EMAIL, INKDASH_URL, interests, socials } from "@/lib/site";
import { getLatest } from "@/lib/writing";

export default async function Home() {
  const [latest, channels] = await Promise.all([getLatest(4), getChannels()]);
  const game = ideas.find((p) => p.title === "LyricsGuessr")!;
  const work = projects.filter((p) => p.image).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-copy">
          <h1 className="hero-title">Merhaba, ben Onur.</h1>
          <p className="mt-4 max-w-[40rem] text-xl font-medium sm:text-2xl sm:leading-normal">
            Aklıma takılan fikirleri çalışan uygulamalara dönüştürüyorum. Antalya&apos;da
            yaşıyor, bir yazılım ekibine liderlik ediyorum.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#neyle-ugrasiyorum" className="button button-solid">
              Fikirlerim
            </a>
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

      <section id="inkdash" className="inkdash">
        <div className="wrap py-16 sm:py-24">
          <InkdashDemo />
          <div className="mt-12 grid items-end gap-x-20 gap-y-6 lg:grid-cols-2">
            <h2 className="text-4xl sm:text-5xl">Yeni uygulamam Inkdash ile tanış</h2>
            <div>
              <p className="text-lg">
                Kitabını kelime kelime, hep aynı noktada gösteren e-kitap okuyucu. EPUB, PDF ve TXT açıyor.
                Windows için ücretsiz, hesap istemiyor.
              </p>
              <p className="mt-6 flex flex-wrap gap-3">
                <a href={INKDASH_URL} target="_blank" rel="noopener noreferrer" className="button inkdash-button">
                  Inkdash&apos;i keşfet
                </a>
                <a
                  href={`${INKDASH_URL}/#download`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-outline"
                >
                  İndir
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="neyle-ugrasiyorum" className="wrap py-20 sm:py-28">
        <h2 className="reveal max-w-[18ch] text-[clamp(2.25rem,5.5vw,4.25rem)]">
          Bir fikrin en güzel hali, çalışan halidir.
        </h2>
        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {interests.map((i) => (
            <div key={i.title} className="reveal">
              <Vignette scene={i.scene} />
              <h3 className="mt-6 text-2xl sm:text-3xl">{i.title}</h3>
              <p className="mt-3 text-lg text-muted">{i.text}</p>
              {i.scene === "cinema" && (
                <Link href="/filmler" className="text-link mt-3 inline-block">
                  Ne izliyorum?
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="youtube" className="bg-soft py-20 sm:py-28">
        <div className="wrap">
          <div className="reveal max-w-3xl">
            <h2 className="text-4xl sm:text-5xl">YouTube&apos;da iplik sökülüyor</h2>
            <p className="mt-5 text-lg text-muted">
              İki kanalda kısa animasyonlar yapıyorum. Biri örgüden, öbürü nakıştan.
            </p>
          </div>
          <div className="mt-14 grid gap-x-14 gap-y-16 lg:grid-cols-2 lg:gap-y-0">
            {channels.map((c) => (
              <article key={c.name} className="channel reveal lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {c.shorts.map((s) => (
                    <a
                      key={s.id}
                      href={shortUrl(s.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      lang={s.lang}
                      className="short-link"
                    >
                      <span className="short">
                        <Image
                          src={s.image}
                          alt=""
                          width={540}
                          height={960}
                          sizes="(min-width: 64rem) 12rem, 30vw"
                        />
                      </span>
                      <span className="mt-3 block text-base leading-snug font-semibold max-sm:text-sm">{s.title}</span>
                    </a>
                  ))}
                </div>
                <h3 className="mt-7 text-2xl sm:text-3xl">{c.name}</h3>
                <p className="mt-2 text-lg text-muted">{c.text}</p>
                <a
                  href={`${c.href}?sub_confirmation=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-solid mt-5 justify-self-start"
                >
                  Abone ol<span className="sr-only">: {c.name}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 sm:py-28">
        <article className="reveal grid items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <ProjectShot image={game.image!} sizes="(min-width: 64rem) 44rem, 92vw" />
          <div>
            <h2 className="text-4xl sm:text-5xl">Şarkının devamını bilir misin?</h2>
            <p className="mt-5 text-lg">{game.title}: {game.summary}</p>
            <a href={game.link!.href} target="_blank" rel="noopener noreferrer" className="button button-outline mt-6">
              Oyna
            </a>
          </div>
        </article>
      </section>

      <section className="bg-soft py-20 sm:py-28">
        <div className="wrap">
          <div className="reveal grid gap-x-20 gap-y-6 lg:grid-cols-2">
            <h2 className="text-4xl sm:text-5xl">Ekiple yaptıklarım</h2>
            <div className="space-y-5 text-lg">
              {about.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {work.map((p) => (
              <article key={p.title} className="reveal">
                <ProjectShot image={p.image!} sizes="(min-width: 48rem) 24rem, 92vw" />
                <h3 className="mt-5 text-2xl">{p.title}</h3>
                <p className="mt-1 text-muted">{p.kind}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/projects" className="text-link">
              Tüm projeler
            </Link>
            <Link href="/cv" className="text-link">
              Özgeçmişim
            </Link>
          </p>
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
          <h2 className="text-4xl sm:text-5xl">Bir fikrin mi var? Konuşalım.</h2>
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
