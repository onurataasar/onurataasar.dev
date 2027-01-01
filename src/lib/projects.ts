export type ArtName = "offers" | "route" | "shelf";

export interface Project {
  title: string;
  kind: string;
  summary: string;
  tech: string[];
  bullets: string[];
  art?: ArtName;
}

export const projects: Project[] = [
  {
    title: "Farmaborsa",
    kind: "Eczaneler için B2B pazar yeri",
    summary:
      "Eczanelerin aynı ürünü farklı fiyatlarla sunarak rekabet ettiği pazar yeri. Frontend'in tamamını geliştirdim.",
    tech: ["Next.js", "TypeScript"],
    bullets: [
      "Bir ürüne verilen birden çok teklifi değerlendirmeyi sağlayan dinamik listeleme ve karşılaştırma ekranlarını kurdum.",
      "Sabit fiyatlı katalog yerine rekabetçi pazar yeri yapısını yansıtan, fiyat odaklı akışlar geliştirdim.",
      "REST API'leri entegre ettim; fiyat, teklif ve stok durumuna bağlı karmaşık state'i yönettim.",
      "Performans ve bakım kolaylığını gözeten, ölçeklenebilir bir frontend mimarisi kurdum.",
    ],
    art: "offers",
  },
  {
    title: "Ördek Panel",
    kind: "VIP araç transfer platformu",
    summary:
      "Yönetim paneli ve web uygulaması. İlk kurulumdan production'a kadar frontend'in sorumluluğunu üstlendim.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [
      "API sözleşmelerini ve veri modellerini backend geliştiricilerle birlikte tanımladım.",
      "Frontend mimari kalıplarını izleyerek kodun bakımını kolay tuttum.",
    ],
    art: "route",
  },
  {
    title: "Lokman E-Ticaret",
    kind: "Eczaneler için B2B e-ticaret",
    summary:
      "Eczanelerin iş akışına özel kuralları olan B2B alışveriş platformu.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [
      "Frontend gereksinimlerini, eczane iş akışlarına özgü kurallarla backend ekibiyle birlikte uyumlu hale getirdim.",
      "Stok değişimi, fiyat güncellemesi ve sipariş doğrulama gibi uç durumları frontend katmanında ele aldım.",
    ],
    art: "shelf",
  },
  {
    title: "Fundervest",
    kind: "Girişim yatırım platformu",
    summary: "Yatırımcıların yeni kurulan girişimleri takip ettiği web uygulaması.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: ["Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim."],
  },
  {
    title: "Crystal Aligner",
    kind: "Şeffaf plak takip sistemi",
    summary: "Diş plaklarının takibi için yönetim paneli ve web uygulaması.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: ["Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim."],
  },
  {
    title: "Ledbim",
    kind: "Kurumsal tanıtım sayfası",
    summary: "Çalıştığım şirketin tanıtım sayfasını tasarladım ve geliştirdim.",
    tech: ["React", "Next.js", "TypeScript"],
    bullets: [],
  },
];
