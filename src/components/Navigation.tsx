"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = routes.map(({ href, label }) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className="block py-3 font-medium underline-offset-8 hover:text-accent aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 md:px-3 md:py-2"
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    // On the home page the header floats over the hero's sky.
    <header className={`z-20 w-full ${pathname === "/" ? "absolute" : "relative"}`}>
      <nav aria-label="Ana menü" className="wrap flex h-20 items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight hover:text-accent">
          Onur Ata Asar
        </Link>
        <div className="flex items-center gap-1">
          <ul className="hidden md:flex">{links}</ul>
          <ThemeToggle />
          <button
            type="button"
            className="h-11 cursor-pointer px-2 font-medium md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Kapat" : "Menü"}
          </button>
        </div>
      </nav>
      {open && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-0 top-20 divide-y divide-line border-y border-line bg-bg px-[clamp(1.25rem,5vw,3rem)] text-lg shadow-lg md:hidden"
        >
          {links}
        </ul>
      )}
    </header>
  );
}
