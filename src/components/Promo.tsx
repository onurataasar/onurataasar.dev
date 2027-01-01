"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { INKDASH_URL } from "@/lib/site";

const DELAY = 12_000;
const REST = 30 * 24 * 60 * 60 * 1000;
const promos = ["inkdash", "youtube"] as const;
type PromoId = (typeof promos)[number];

/** Next promo that hasn't been shown in the last 30 days; none if this visit already had one. */
function pick(): PromoId | null {
  try {
    if (sessionStorage.getItem("promo")) return null;
    const next = promos.find((id) => Date.now() - Number(localStorage.getItem(`promo-${id}`) ?? 0) > REST);
    if (!next) return null;
    sessionStorage.setItem("promo", next);
    localStorage.setItem(`promo-${next}`, String(Date.now()));
    return next;
  } catch {
    // Without storage it would come back on every page, so stay quiet.
    return null;
  }
}

interface Video {
  title: string;
  lang: string;
  image: StaticImageData | string;
  href: string;
  channel: string;
}

/** Small corner card for Inkdash on the first visit and the newest short on a later one. */
export function Promo({ video }: { video: Video }) {
  const [promo, setPromo] = useState<PromoId | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setPromo(pick()), DELAY);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!promo) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPromo(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [promo]);

  if (!promo) return null;
  const close = () => setPromo(null);
  const inkdash = promo === "inkdash";

  return (
    <aside aria-label="Duyuru" className={`promo ${inkdash ? "inkdash" : ""}`}>
      {!inkdash && (
        <span className="short w-20 shrink-0 self-start">
          <Image src={video.image} alt="" width={540} height={960} sizes="5rem" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="pr-10 text-xl leading-tight font-bold">
          {inkdash ? "Kitaplarını daha hızlı oku" : `${video.channel}'da yeni video`}
        </p>
        {inkdash ? (
          <p className="mt-2 text-base">Yeni uygulamam Inkdash kelimeleri gözünün önüne getiriyor. Windows için ücretsiz.</p>
        ) : (
          <p lang={video.lang} className="mt-2 text-base text-muted">
            {video.title}
          </p>
        )}
        <a
          href={inkdash ? INKDASH_URL : video.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className={`button mt-4 ${inkdash ? "inkdash-button" : "button-solid"}`}
        >
          {inkdash ? "Inkdash'i keşfet" : "İzle"}
        </a>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Duyuruyu kapat"
        className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full hover:text-accent"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </aside>
  );
}
