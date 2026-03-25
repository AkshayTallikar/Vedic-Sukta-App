# Vedic Sukta

An interactive learning platform for studying all Rigvedic suktas — with Devanagari script, IAST transliteration, English meaning, and per-verse progress tracking.

## Quick Start

```bash
git clone <repo-url>
cd vedic-sukta
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (hot reload) |
| `npm run build` | Build for production |
| `npm run start` | Run production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
vedic-sukta/
├── PRD.md                        ← Product Requirements Document
├── src/
│   ├── app/                      ← Next.js App Router pages
│   │   ├── page.tsx              ← Homepage (Mandala grid)
│   │   ├── mandala/[id]/page.tsx ← Mandala sukta listing
│   │   └── sukta/[m]/[s]/page.tsx← Verse Reader page
│   ├── components/               ← Reusable UI components
│   ├── context/                  ← React Context (progress state)
│   ├── lib/                      ← Utilities, localStorage helpers
│   └── types/                    ← TypeScript interfaces
└── public/
    └── data/                     ← Static JSON corpus (per mandala)
        ├── mandala-1.json
        └── ...
```

## Data Format

```json
{
  "mandala": 1,
  "sukta": 1,
  "deity": "Agni",
  "rishi": "Madhuchhandas Vaishvamitra",
  "metre": "Gayatri",
  "verses": [
    {
      "verse": 1,
      "devanagari": "अग्निमीळे पुरोहितं...",
      "iast": "agnimīḷe purohitaṃ...",
      "meaning": "I praise Agni, the household priest..."
    }
  ]
}
```

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Noto Sans Devanagari + Noto Serif (Google Fonts)
- **Search:** Fuse.js (client-side fuzzy search)
- **Progress:** React Context + localStorage (no backend, no auth)
- **Hosting:** Vercel
