import type { StaticImageData } from "next/image";
import Parser from "rss-parser";
import restitchedCuba from "@/assets/youtube/restitched-cuba.webp";
import restitchedSpain from "@/assets/youtube/restitched-nueva-espana.webp";
import restitchedWw1 from "@/assets/youtube/restitched-ww1.webp";
import twineArda from "@/assets/youtube/twine-arda-guler.webp";
import twineLebron from "@/assets/youtube/twine-lebron.webp";
import twineMessi from "@/assets/youtube/twine-messi-ronaldo.webp";

export interface Short {
  id: string;
  title: string;
  /** Feed titles are English, the hand-picked ones below are Turkish. */
  lang: "en" | "tr";
  image: StaticImageData | string;
}

export interface Channel {
  name: string;
  href: string;
  feedId: string;
  text: string;
  shorts: Short[];
}

export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;

/** Onur's YouTube channels. These shorts stand in when the feed can't be read. */
const channels: Channel[] = [
  {
    name: "Extra Twine",
    href: "https://www.youtube.com/@extratwine",
    feedId: "UCRB9On_HEp4lBQFQzatHxlA",
    text: "Futbolun büyük tartışmaları, yünden örülmüş halleriyle. Rekabetler, rekorlar ve “ya öyle olsaydı” soruları.",
    shorts: [
      { id: "nVovTJE1Fqs", image: twineMessi, lang: "tr", title: "Messi'nin Barça golleri mi, Ronaldo'nun Real Madrid golleri mi: kim önde?" },
      { id: "KxDdu4xZt9U", image: twineLebron, lang: "tr", title: "LeBron James futbolcu olsaydı ne olurdu?" },
      { id: "ieVg8R_7Y10", image: twineArda, lang: "tr", title: "Arda Güler şimdiden Pedri'den iyi. Aksini kanıtla." },
    ],
  },
  {
    name: "History, Restitched",
    href: "https://www.youtube.com/@historyrestitched",
    feedId: "UCLKchGr8BV7sWEoO3xuz65Q",
    text: "Tarihte tek bir anı değiştirip ipin ucunu takip ediyorum. Önce gerçekte olan, sonra işlemeli haritalarda olabilecek olan.",
    shorts: [
      { id: "dSh6UxBRJ3Y", image: restitchedSpain, lang: "tr", title: "ABD'yi İngiltere değil İspanya kolonileştirseydi?" },
      { id: "WXfRC5qpbgI", image: restitchedCuba, lang: "tr", title: "ABD 1962'de Küba'yı bombalasaydı ne olurdu?" },
      { id: "v9nyKBVDlpo", image: restitchedWw1, lang: "tr", title: "I. Dünya Savaşı'nı İttifak Devletleri kazansaydı ne olurdu?" },
    ],
  },
];

const parser = new Parser({ customFields: { item: [["yt:videoId", "videoId"]] } });

async function getLatestShorts(channel: Channel): Promise<Short[]> {
  try {
    const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel.feedId}`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`Status code ${response.status}`);
    const feed = await parser.parseString(await response.text());
    const shorts = feed.items
      .filter((item) => item.videoId && item.title)
      .slice(0, 3)
      .map((item): Short => ({
        id: item.videoId,
        title: item.title!,
        lang: "en",
        image: `https://i.ytimg.com/vi/${item.videoId}/oardefault.jpg`,
      }));
    return shorts.length === 3 ? shorts : channel.shorts;
  } catch (error) {
    console.error(`Failed to fetch the ${channel.name} feed:`, error);
    return channel.shorts;
  }
}

/** The channels with their three newest shorts. */
export function getChannels(): Promise<Channel[]> {
  return Promise.all(channels.map(async (c) => ({ ...c, shorts: await getLatestShorts(c) })));
}
