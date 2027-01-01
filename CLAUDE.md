# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal blog and developer notes site for Onur Ata Asar. Built with Next.js 15 (App Router), React 19, TypeScript 5, and Tailwind CSS 4. Site content is primarily in Turkish. Deployed on Vercel.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

No test framework is configured.

## Architecture

### Routing (App Router)

- `/` — Homepage
- `/blog` — Blog listing combining local MDX posts and Medium RSS feed posts
- `/blog/local/[slug]` — Local blog post (from `content/blog/*.mdx`)
- `/blog/medium/[slug]` — Medium blog post (fetched via RSS, HTML sanitized with DOMPurify)
- `/filmler` — Favourites and latest diary entries from Letterboxd (`src/lib/letterboxd.ts`; RSS cached 1 hour, favourites kept by hand)
- `/projects`, `/cv`, `/iletisim` — Projects, CV and contact; their content lives in `src/lib/projects.ts` and `src/lib/site.ts`
- `/notes` — Developer notes listing
- `/notes/[slug]` — Individual note (from `content/notes/*.mdx`)

### Content System

Content lives in `content/blog/` and `content/notes/` as `.mdx` files with YAML frontmatter (title, date, description), read by `src/lib/mdx.ts` and rendered as markdown by `src/lib/markdown.ts` (`marked` + `highlight.js`). JSX in these files is not evaluated. The leading H1 is dropped because the page header shows the title.

Medium posts come from the RSS feed via `src/lib/medium.ts` (cached 1 hour). `src/lib/writing.ts` merges both sources for the lists. A failed feed yields no Medium posts; it never breaks the page.

Dates: blog uses `"YYYY-MM-DD"`, notes use `"DD.MM.YYYY"`. Always go through `src/lib/date.ts`; `new Date()` reads the notes format wrong.

### Components

Server components by default. Client components: `Navigation`, `ThemeToggle`, `ThemeProvider`, `CopyEmail`, `ErrorMessage`, `InkdashDemo`, `Promo`.

### Design

- The view over the Gulf of Antalya: day in the light theme, night in the dark one. `Scene.tsx` and `Bougainvillea.tsx` hold baked path data; all their colours are CSS variables in `globals.css`.
- Colour tokens (`bg`, `ink`, `muted`, `line`, `soft`, `link`, `accent`, `band`) are defined in `:root` and `.dark`, exposed to Tailwind via `@theme inline`. Use `text-accent` etc., not raw hex values.
- Motion is CSS only and lives in the Motion block of `globals.css`, inside `prefers-reduced-motion: no-preference`. Scroll effects use `animation-timeline` behind `@supports`; content must be visible without them.
- The hero fills exactly the first screen: copy on top, scene in the remaining height, boat always visible. Check at 1366x650 and 390x664 after any change.
- Onur's voice and interests (ideas, automations, films) lead the home page; own projects (`ideas`) come before team work (`projects`). Keep Ledbim in the background: name it on the CV only.
- Project screens in `src/assets/projects/` (3:2) are real web or desktop screens. No mobile screens; Onur doesn't build mobile apps.
- The home page promotes Inkdash (right below the hero) and the YouTube channels. Shorts come from the channels' RSS (`src/lib/channels.ts`, cached 1 hour) with hand-picked ones as a fallback.
- `Promo` is one small card, 12 seconds in, at most once per visit; each promo rests 30 days after it was shown. Keep it non-modal and never let it take focus.
- Dark mode is class based (`next-themes`), follows the system until toggled.
- Schibsted Grotesk for text, JetBrains Mono for code only. Keep the `latin-ext` subset: it carries ğ, ş, ı, İ.
- `public/Onur-Ata-Asar-CV.pdf` is printed from `content/cv.html`; keep it in step with `src/lib/site.ts`.
- Blank out real business figures in screenshots of admin panels.
- `public/og.png` is a screenshot of the hero; retake it if the scene changes.
- UI copy is Turkish. Don't add project metrics that Onur hasn't confirmed.

### Path Alias

`@/*` maps to `./src/*` (tsconfig path alias).
