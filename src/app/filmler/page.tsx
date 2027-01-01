import type { Metadata } from "next";
import Image from "next/image";
import { formatDate } from "@/lib/date";
import { favorites, getWatched, LETTERBOXD_URL, type Film } from "@/lib/letterboxd";

export const metadata: Metadata = {
  title: "Filmler",
  description: "Onur Ata Asar'ın favori filmleri ve Letterboxd'daki son izledikleri.",
};

function Poster({ film }: { film: Film }) {
  return (
    <div className="poster">
      {film.poster && <Image src={film.poster} alt="" width={600} height={900} unoptimized />}
    </div>
  );
}

function Rating({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`5 üzerinden ${value.toLocaleString("tr-TR")}`} className="text-accent">
      {"★".repeat(Math.floor(value))}
      {value % 1 ? "½" : ""}
    </span>
  );
}

export default async function FilmsPage() {
  const watched = await getWatched(10);

  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Filmler</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted">
        İzlediklerimi Letterboxd&apos;a not ediyorum, burası da kendiliğinden güncelleniyor.
      </p>

      {favorites.length > 0 && (
        <section className="mt-16">
          <h2 className="text-4xl sm:text-5xl">Favorilerim</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {favorites.map((film) => (
              <li key={film.link} className="reveal">
                <a href={film.link} target="_blank" rel="noopener noreferrer" className="block hover:text-accent">
                  <Poster film={film} />
                  <h3 className="mt-4 text-xl sm:text-2xl">{film.title}</h3>
                  <p className="mt-1 text-muted">{film.year}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-20">
        <h2 className="text-4xl sm:text-5xl">Son izlediklerim</h2>
        {watched.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            {watched.map((film) => (
              <li key={`${film.link}${film.watchedDate}`} className="reveal">
                <a href={film.link} target="_blank" rel="noopener noreferrer" className="block hover:text-accent">
                  <Poster film={film} />
                  <h3 className="mt-3 text-lg">{film.title}</h3>
                  <p className="mt-1 text-base text-muted">
                    {film.rating !== null && (
                      <>
                        <Rating value={film.rating} />
                        <br />
                      </>
                    )}
                    <time dateTime={film.watchedDate}>{formatDate(film.watchedDate)}</time>
                    {film.rewatch && ", yeniden"}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-lg text-muted">Letterboxd&apos;a şu an ulaşılamıyor, liste birazdan geri gelir.</p>
        )}
        <p className="mt-12">
          <a href={LETTERBOXD_URL} target="_blank" rel="noopener noreferrer" className="text-link">
            Letterboxd&apos;da hepsi
          </a>
        </p>
      </section>
    </div>
  );
}
