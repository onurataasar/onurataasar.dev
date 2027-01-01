import type { StaticImageData } from "next/image";
import beagle from "@/assets/projects/beagle.webp";
import crystalAligner from "@/assets/projects/crystal-aligner.webp";
import farmaborsa from "@/assets/projects/farmaborsa.webp";
import ledbim from "@/assets/projects/ledbim.webp";
import lokman from "@/assets/projects/lokman.webp";
import ordek from "@/assets/projects/ordek.webp";

export interface Project {
  title: string;
  kind: string;
  summary: string;
  tech: string[];
  bullets: string[];
  /** Screens from the product's own public pages. */
  image?: { src: StaticImageData; alt: string };
  link?: { href: string; label: string };
}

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
    image: { src: farmaborsa, alt: "FarmaB'de bir ürünün fiyata göre sıralanmış teklifleri" },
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
    image: { src: ordek, alt: "Ördek mobil uygulamasında ilan detayı, şoför ve araç seçimi" },
    link: { href: "https://www.ledbim.com/project/ordek", label: "Ledbim'de Ördek" },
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
    link: { href: "https://www.ledbim.com/project/beagle", label: "Ledbim'de Beagle" },
  },
  {
    title: "Ledbim",
    kind: "Kurumsal site",
    summary: "Çalıştığım şirketin tanıtım sayfasını tasarladım ve geliştirdim.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [],
    image: { src: ledbim, alt: "Ledbim sitesinin açılış ekranı" },
    link: { href: "https://www.ledbim.com", label: "ledbim.com" },
  },
  {
    title: "Fundervest",
    kind: "Girişim yatırım platformu",
    summary: "Yatırımcıların yeni kurulan girişimleri takip ettiği web uygulaması.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: ["Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim."],
  },
];
