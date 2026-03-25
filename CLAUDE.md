# CLAUDE.md — Vedic Sukta

## Project
Interactive Rigveda learning platform with Devanagari, IAST, English meaning, and per-verse progress tracking.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Fuse.js for client-side search
- React Context + localStorage for progress (no backend, no auth)
- Static JSON corpus in `public/data/`

## Dev Commands
- **Start dev:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`

## Key Files
- `src/app/page.tsx` — Homepage (Mandala grid)
- `src/app/mandala/[id]/page.tsx` — Sukta listing for a Mandala
- `src/app/sukta/[m]/[s]/page.tsx` — Verse Reader
- `src/context/ProgressContext.tsx` — localStorage progress state
- `src/lib/progress.ts` — localStorage read/write helpers
- `src/types/index.ts` — Shared TypeScript types (Sukta, Verse, etc.)
- `public/data/mandala-N.json` — Corpus data (Devanagari + IAST + meaning)

## Conventions
- localStorage keys: `vs_rv_{mandala}_{sukta}_{verse}` (e.g. `vs_rv_1_1_3`)
- All verse data lives in `public/data/` as static JSON — never fetched from an API
- Components in `src/components/` are PascalCase
- Fonts: `Noto Sans Devanagari` for Devanagari text, `Noto Serif` for IAST
- Progress bar shows X/N verses learned per sukta

## Do Not
- Commit `.env.local`
- Add a database or backend — v1 is fully static
- Push directly to main
