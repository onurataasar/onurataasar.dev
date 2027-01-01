import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { EMAIL, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Onur Ata Asar'a e-posta, LinkedIn veya GitHub üzerinden ulaş.",
};

export default function ContactPage() {
  return (
    <div className="wrap pt-10 pb-24">
      <h1 className="text-5xl sm:text-6xl">Konuşalım</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted">
        Freelance ve tam zamanlı fırsatlara açığım. Antalya&apos;dan ya da uzaktan çalışabilirim.
      </p>
      <p className="mt-12 text-[clamp(1.35rem,5.5vw,3.5rem)] font-bold tracking-tight">{EMAIL}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`} className="button button-solid">
          E-posta gönder
        </a>
        <CopyEmail />
      </div>
      <ul className="mt-16 divide-y divide-line border-y border-line">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-baseline justify-between gap-x-6 py-5 hover:text-accent"
            >
              <span className="text-2xl font-bold">{s.label}</span>
              <span>{s.handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
