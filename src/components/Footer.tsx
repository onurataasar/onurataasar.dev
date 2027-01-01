import { socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-base text-muted">
      <p>© {new Date().getFullYear()} Onur Ata Asar, Antalya</p>
      <ul className="flex gap-6">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-accent">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
