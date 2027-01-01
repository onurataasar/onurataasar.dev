import Parser from "rss-parser";

export const LETTERBOXD_USER = "oenyuar";
export const LETTERBOXD_URL = `https://letterboxd.com/${LETTERBOXD_USER}/`;

export interface Film {
  title: string;
  year: string;
  poster: string;
  link: string;
}

export interface WatchedFilm extends Film {
  watchedDate: string;
  /** 0.5 to 5, or null when Onur didn't rate it. */
  rating: number | null;
  rewatch: boolean;
}

/** The four favourites on the Letterboxd profile. The feed doesn't carry them, so update by hand. */
export const favorites: Film[] = [
  {
    title: "Kill Bill: Vol. 1",
    year: "2003",
    poster: "https://a.ltrbxd.com/resized/sm/upload/sw/w2/ep/v4/9O50TVszkz0dcP5g6Ej33UhR7vw-0-600-0-900-crop.jpg?v=5a65f5202f",
    link: "https://letterboxd.com/film/kill-bill-vol-1/",
  },
  {
    title: "Aftersun",
    year: "2022",
    poster: "https://a.ltrbxd.com/resized/film-poster/8/6/8/5/5/8/868558-aftersun-0-600-0-900-crop.jpg?v=5ce2118fca",
    link: "https://letterboxd.com/film/aftersun/",
  },
  {
    title: "The Breakfast Club",
    year: "1985",
    poster: "https://a.ltrbxd.com/resized/film-poster/5/0/5/1/8/50518-the-breakfast-club-0-600-0-900-crop.jpg?v=cce37bedf1",
    link: "https://letterboxd.com/film/the-breakfast-club/",
  },
  {
    title: "Project Hail Mary",
    year: "2026",
    poster: "https://a.ltrbxd.com/resized/film-poster/6/1/1/2/8/8/611288-project-hail-mary-0-600-0-900-crop.jpg?v=ac31b6ec03",
    link: "https://letterboxd.com/film/project-hail-mary/",
  },
];

const parser = new Parser({
  customFields: {
    item: [
      ["letterboxd:filmTitle", "filmTitle"],
      ["letterboxd:filmYear", "filmYear"],
      ["letterboxd:memberRating", "memberRating"],
      ["letterboxd:rewatch", "rewatch"],
      ["letterboxd:watchedDate", "watchedDate"],
      ["description", "description"],
    ],
  },
});

/** Latest diary entries. A failed feed yields none; it never breaks the page. */
export async function getWatched(limit: number): Promise<WatchedFilm[]> {
  try {
    const response = await fetch(`${LETTERBOXD_URL}rss/`, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`Status code ${response.status}`);
    const feed = await parser.parseString(await response.text());
    return feed.items
      // The feed also holds lists, which have no film title.
      .filter((item) => item.filmTitle && item.watchedDate)
      .slice(0, limit)
      .map((item) => ({
        title: item.filmTitle,
        year: item.filmYear ?? "",
        poster: item.description?.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? "",
        link: item.link ?? LETTERBOXD_URL,
        watchedDate: item.watchedDate,
        rating: item.memberRating ? Number(item.memberRating) : null,
        rewatch: item.rewatch === "Yes",
      }));
  } catch (error) {
    console.error("Failed to fetch Letterboxd feed:", error);
    return [];
  }
}
