export const SITE_URL = "https://www.onurata.com";
export const EMAIL = "onurataasar@gmail.com";

export const routes = [
  { href: "/projects", label: "Projeler" },
  { href: "/blog", label: "Yazılar" },
  { href: "/notes", label: "Notlar" },
  { href: "/cv", label: "CV" },
  { href: "/iletisim", label: "İletişim" },
];

export const socials = [
  { href: "https://github.com/onurataasar", label: "GitHub", handle: "onurataasar" },
  { href: "https://www.linkedin.com/in/onur-ata-asar/", label: "LinkedIn", handle: "onur-ata-asar" },
  { href: "https://medium.com/@onurataasar", label: "Medium", handle: "@onurataasar" },
];

export const about = [
  "Ağırlıklı olarak React, Next.js ve TypeScript ile çalışıyorum. Production ortamında kullanılan web uygulamalarını geliştiriyor ve sürdürüyorum. Ölçeklenebilir component yapıları kurmaya, karmaşık API entegrasyonlarını yönetmeye ve performanslı kullanıcı deneyimleri sunmaya odaklanıyorum.",
  "Frontend tarafında sorumluluk almayı, backend ve tasarım ekipleriyle yakın çalışmayı seviyorum. Kod kalitesi, sürdürülebilir mimari ve uzun vadede kolay bakım yapılabilir projeler benim için her zaman öncelikli.",
];

export const skills = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { label: "State ve veri", items: ["Redux Toolkit", "Context API", "React Query", "Axios", "REST API"] },
  { label: "Stil", items: ["Tailwind CSS", "Styled Components", "Sass", "Framer Motion", "Material UI"] },
  { label: "Test ve DevOps", items: ["Playwright", "Jest", "Azure Pipelines", "Sentry", "Vercel"] },
  { label: "Araçlar", items: ["Git", "GitHub", "ESLint", "Prettier", "Figma"] },
];

export const experiences = [
  {
    role: "Frontend Developer",
    company: "Ledbim",
    period: "Aralık 2022 – bugün",
    location: "Antalya",
    bullets: [
      "Birden çok iç araçta ve müşteriye açık uygulamada kullanılan, ölçeklenebilir React component kütüphaneleri tasarladım ve geliştirdim.",
      "Next.js ile SSR sayfalar geliştirip iyileştirdim; SEO, erişilebilirlik ve ilk yükleme performansını belirgin şekilde artırdım.",
      "Karmaşık REST API yanıtlarını entegre ettim; veri normalizasyonu, hata durumları ve frontend state yönetimini üstlendim.",
      "Agile sprintlerde backend geliştiriciler ve tasarımcılarla yakın çalıştım.",
      "Code splitting, memoization ve görsel optimizasyonu gibi performans tekniklerini uyguladım.",
      "Frontend code review süreçlerine öncülük ettim, ekip arkadaşlarıma mentorluk yaptım ve ortak kod standartlarının oluşmasına katkı sağladım.",
      "Playwright ve Jest ile otomatik test süreçleri kurdum ve sürdürdüm.",
      "Azure DevOps üzerindeki CI/CD süreçlerine katkıda bulundum.",
    ],
  },
  {
    role: "Stajyer",
    company: "Ledbim",
    period: "Ağustos 2022 – Kasım 2022",
    location: "Antalya",
    bullets: [
      "Otellerde servis araçlarını takip etmek için “Beagle” adlı web uygulamasını tasarladım ve geliştirdim.",
      "Axios ile REST API entegrasyonu yaptım, global state'i Redux ile yönettim.",
      "Component mimarisi, routing ve yeniden kullanılabilir hook'lar üzerine deneyim kazandım.",
      "Ant Design ve Material UI gibi arayüz kütüphaneleriyle çalıştım.",
    ],
  },
];

export const education = {
  institution: "Akdeniz Üniversitesi",
  degree: "Bilgisayar Mühendisliği (İngilizce)",
  period: "Eylül 2016 – Haziran 2022",
  location: "Antalya",
};

export const languages = [
  { name: "Türkçe", level: "Ana dil" },
  { name: "İngilizce", level: "B2" },
  { name: "Almanca", level: "A1" },
];
