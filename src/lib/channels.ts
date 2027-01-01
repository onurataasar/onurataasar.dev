import restitchedCuba from "@/assets/youtube/restitched-cuba.webp";
import restitchedSpain from "@/assets/youtube/restitched-nueva-espana.webp";
import restitchedWw1 from "@/assets/youtube/restitched-ww1.webp";
import twineArda from "@/assets/youtube/twine-arda-guler.webp";
import twineLebron from "@/assets/youtube/twine-lebron.webp";
import twineMessi from "@/assets/youtube/twine-messi-ronaldo.webp";

/** Onur's YouTube channels, with a few shorts picked by hand. */
export const channels = [
  {
    name: "Extra Twine",
    handle: "@extratwine",
    href: "https://www.youtube.com/@extratwine",
    text: "Futbolun büyük tartışmaları, yünden örülmüş halleriyle. Rekabetler, rekorlar ve “ya öyle olsaydı” soruları.",
    shorts: [
      { id: "nVovTJE1Fqs", image: twineMessi, title: "Messi'nin Barça golleri mi, Ronaldo'nun Real Madrid golleri mi: kim önde?" },
      { id: "KxDdu4xZt9U", image: twineLebron, title: "LeBron James futbolcu olsaydı ne olurdu?" },
      { id: "ieVg8R_7Y10", image: twineArda, title: "Arda Güler şimdiden Pedri'den iyi. Aksini kanıtla." },
    ],
  },
  {
    name: "History, Restitched",
    handle: "@historyrestitched",
    href: "https://www.youtube.com/@historyrestitched",
    text: "Tarihte tek bir anı değiştirip ipin ucunu takip ediyorum. Önce gerçekte olan, sonra işlemeli haritalarda olabilecek olan.",
    shorts: [
      { id: "dSh6UxBRJ3Y", image: restitchedSpain, title: "ABD'yi İngiltere değil İspanya kolonileştirseydi?" },
      { id: "WXfRC5qpbgI", image: restitchedCuba, title: "ABD 1962'de Küba'yı bombalasaydı ne olurdu?" },
      { id: "v9nyKBVDlpo", image: restitchedWw1, title: "I. Dünya Savaşı'nı İttifak Devletleri kazansaydı ne olurdu?" },
    ],
  },
];
