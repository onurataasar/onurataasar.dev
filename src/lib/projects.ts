import type { StaticImageData } from "next/image";
import beagle from "@/assets/projects/beagle.webp";
import crystalAligner from "@/assets/projects/crystal-aligner.webp";
import farmaborsa from "@/assets/projects/farmaborsa.webp";
import inkdash from "@/assets/projects/inkdash.webp";
import lokman from "@/assets/projects/lokman.webp";
import ordek from "@/assets/projects/ordek.webp";
import lyricsguessr from "@/assets/projects/lyricsguessr.webp";
import { INKDASH_URL } from "@/lib/site";

export interface Project {
  title: string;
  kind: string;
  summary: string;
  tech: string[];
  bullets: string[];
  /** Web or desktop screens only; Onur doesn't build mobile apps. */
  image?: { src: StaticImageData; alt: string };
  link?: { href: string; label: string };
}

/** Onur's own ideas, built outside work. */
export const ideas: Project[] = [
  {
    title: "Inkdash",
    kind: "Hızlı okuma için e-kitap okuyucu",
    summary:
      "Gözün satırlarda gezinmiyor, kelimeler sana geliyor. EPUB, PDF ve TXT kitapları tek noktada, dakikada 100 ile 1000 kelime arasında bir hızla okutan ücretsiz Windows uygulaması.",
    tech: ["TypeScript", "React", "Electron"],
    bullets: [
      "Zor cümlelerde yavaşlıyor, kolaylarda hızlanıyor; ortalama hız senin seçtiğin yerde kalıyor.",
      "İstediğin an normal sayfa görünümüne geçip kaldığın kelimeden devam edebiliyorsun.",
      "Kitapların ve okuma geçmişin bilgisayarında kalıyor. Hesap açmak gerekmiyor.",
      "Oyun koluyla da okunuyor: tetiğe ne kadar basarsan kelimeler o kadar hızlı geliyor.",
    ],
    image: { src: inkdash, alt: "Inkdash'te Alice Harikalar Diyarında: büyük puntoyla tek kelime, altında metindeki yeri" },
    link: { href: INKDASH_URL, label: "inkdash.onurata.com" },
  },
  {
    title: "LyricsGuessr",
    kind: "Şarkı sözü tahmin oyunu",
    summary:
      "Şarkının sözünü hatırla, devamını yaz. 90'lar Türkçe pop'tan Anadolu rock'a uzanan listeler ve herkes için aynı olan günün şarkısı var.",
    tech: ["TypeScript"],
    bullets: ["Her turda sözün yalnızca kısa bir parçası görünüyor, devamını hafızandan tamamlıyorsun."],
    image: { src: lyricsguessr, alt: "LyricsGuessr'ın şarkı arama alanı, günün şarkısı ve çalma listeleri" },
    link: { href: "https://lyricsguessr.vercel.app", label: "lyricsguessr.vercel.app" },
  },
  {
    title: "x-hide-verified-replies",
    kind: "Chrome eklentisi",
    summary:
      "X'te bir gönderinin altındaki onaylı hesap yanıtlarını gizliyor, geriye gerçek sohbet kalıyor.",
    tech: ["JavaScript"],
    bullets: [],
    link: { href: "https://github.com/onurataasar/x-hide-verified-replies", label: "GitHub'da eklenti" },
  },
];

/** Team work. Ledbim stays in the background here; it belongs on the CV. */
export const projects: Project[] = [
  {
    title: "Farmaborsa",
    kind: "Eczaneler için B2B pazar yeri",
    summary:
      "Eczanelerin aynı ürünü farklı fiyatlarla sunarak rekabet ettiği pazar yeri. Bugünkü adı FarmaB. Frontend'in tamamını geliştirdim.",
    tech: ["Next.js", "TypeScript"],
    bullets: [
      "Bir ürüne verilen birden çok teklifi değerlendirmeyi sağlayan dinamik listeleme ve karşılaştırma ekranlarını kurdum.",
      "Sabit fiyatlı katalog yerine rekabetçi pazar yeri yapısını yansıtan, fiyat odaklı akışlar geliştirdim.",
      "REST API'leri entegre ettim; fiyat, teklif ve stok durumuna bağlı karmaşık state'i yönettim.",
      "Performans ve bakım kolaylığını gözeten, ölçeklenebilir bir frontend mimarisi kurdum.",
    ],
    image: { src: farmaborsa, alt: "FarmaB web sitesinin açılış ekranı" },
    link: { href: "https://farmaborsa.com", label: "farmaborsa.com" },
  },
  {
    title: "Ördek",
    kind: "B2B VIP transfer platformu",
    summary:
      "Transfer ihtiyacı olanlarla araç sahiplerini ilan üzerinden eşleştiren platform. Yönetim paneli ve web uygulamasının frontend'ini ilk kurulumdan production'a kadar üstlendim.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [
      "API sözleşmelerini ve veri modellerini backend geliştiricilerle birlikte tanımladım.",
      "Frontend mimari kalıplarını izleyerek kodun bakımını kolay tuttum.",
    ],
    image: { src: ordek, alt: "Ördek yönetim panelinin ana ekranı, rakamlar gizlenmiş" },
  },
  {
    title: "Lokman E-Ticaret",
    kind: "Eczaneler için B2B e-ticaret",
    summary:
      "Lokman Ecza Deposu'nun, eczanelerin iş akışına özel kuralları olan sipariş platformu.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [
      "Frontend gereksinimlerini, eczane iş akışlarına özgü kurallarla backend ekibiyle birlikte uyumlu hale getirdim.",
      "Stok değişimi, fiyat güncellemesi ve sipariş doğrulama gibi uç durumları frontend katmanında ele aldım.",
    ],
    image: { src: lokman, alt: "Lokman Ecza Deposu sipariş platformunun giriş ekranı" },
    link: { href: "https://eticaret.lokmanecza.com", label: "eticaret.lokmanecza.com" },
  },
  {
    title: "Crystal Aligner",
    kind: "Şeffaf plak takip sistemi",
    summary: "Şeffaf diş plaklarının takibi için yönetim paneli ve web uygulaması.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: ["Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim."],
    image: { src: crystalAligner, alt: "Crystal Aligner tanıtım sitesinin açılış ekranı" },
    link: { href: "https://crystalaligner.com", label: "crystalaligner.com" },
  },
  {
    title: "Beagle",
    kind: "Araç takip sistemi",
    summary:
      "Otellerdeki servis araçlarını harita üzerinde izleyen takip sistemi. Stajımda web uygulamasını tasarlayıp geliştirdim.",
    tech: ["React", "Redux", "Axios"],
    bullets: ["REST API'leri Axios ile entegre ettim, global state'i Redux ile yönettim."],
    image: { src: beagle, alt: "Beagle panelinde harita ve seçili aracın detayları" },
  },
  {
    title: "Fundervest",
    kind: "Girişim yatırım platformu",
    summary: "Yatırımcıların yeni kurulan girişimleri takip ettiği web uygulaması.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: ["Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim."],
  },
];
