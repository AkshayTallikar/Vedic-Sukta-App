# Product Requirements Document
**Product:** Vedic Sukta — Interactive Rigveda Learning Platform
**Version:** 1.0
**Date:** 2026-03-24
**Status:** Draft

---

## 1. Problem Statement

Students of Sanskrit and Vedic literature have no dedicated, learner-friendly platform to read the Rigveda with accurate IAST transliteration, English meaning, and personal progress tracking. Existing resources are either raw academic databases (inaccessible to beginners), PDF scans, or scattered across many sites with no way to track what has been studied. Learners need a single, well-structured tool that makes the Rigveda approachable and measurable.

## 2. Product Vision

We are building a Vedic Sukta platform so that Sanskrit students and curious learners can systematically study all Rigvedic suktas — with IAST transliteration and English meaning — and track their learning progress verse by verse.

## 3. Target Users & Personas

### Primary Persona: The Sanskrit Learner
- **Who:** College students, self-taught Sanskrit enthusiasts, yoga practitioners beginning Vedic study
- **Goals:** Read through Rigvedic suktas in a structured order, understand meaning, track study progress
- **Pain Points:** Can't find everything in one place; no way to know what they've covered; intimidated by the volume (1028 suktas, 10,552 verses)
- **Technical Level:** Intermediate web user, no Sanskrit expertise required to start

### Secondary Persona: The Practitioner / Devotee
- **Who:** People who recite suktas daily and want reference material alongside their practice
- **Goals:** Quickly look up a specific sukta by mandala/sukta number, see IAST and meaning side by side
- **Pain Points:** Current sites are cluttered, hard to navigate, or lack IAST
- **Technical Level:** Basic web user

---

## 4. User Stories

### Must Have (P0)
- As a learner, I want to browse all suktas organized by Mandala so that I can navigate the full Rigveda structure.
- As a learner, I want to read each verse in Devanagari script with IAST transliteration below it so that I can learn pronunciation.
- As a learner, I want to see the English meaning of each verse so that I can understand what I'm reading.
- As a learner, I want to mark individual verses as "learned" so that I can track my progress.
- As a learner, I want to see a progress bar for each sukta showing how many verses I've marked so that I feel a sense of advancement.
- As a learner, I want to see an overall progress indicator for each Mandala so that I know how much of it I've completed.
- As a learner, I want my progress saved automatically without creating an account so that I can return and pick up where I left off.
- As a learner, I want to navigate to the previous/next sukta easily so that I can study sequentially.

### Should Have (P1)
- As a learner, I want a search bar to find suktas by keyword, deity, or sukta number so that I can jump to a specific hymn.
- As a learner, I want to filter/sort suktas by Mandala so that I can focus on one section at a time.
- As a learner, I want to see metadata for each sukta (Mandala, Sukta number, deity, rishi, metre) so that I have full context.
- As a learner, I want a dashboard showing my overall progress across all 10 Mandalas so that I can see the big picture.
- As a learner, I want to reset my progress for a sukta so that I can re-study it fresh.

### Nice to Have (P2)
- As a learner, I want to toggle between showing/hiding IAST or meaning independently so that I can test my recall.
- As a learner, I want a "study streak" indicator so that I'm motivated to study daily.
- As a learner, I want to add personal notes to a verse so that I can record my own reflections.
- As a learner, I want to export my progress as a summary so that I can share or archive it.
- As a learner, I want word-by-word Sanskrit–English breakdown (anvaya) so that I can study grammar.

---

## 5. Functional Requirements

### Core Features

| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| F1 | Mandala Browser | Top-level navigation showing all 10 Mandalas with sukta count and per-mandala progress | P0 |
| F2 | Sukta Listing | List all suktas within a Mandala with sukta number, deity name, verse count, and per-sukta progress bar | P0 |
| F3 | Verse Reader | Display each verse with: Devanagari text, IAST transliteration, English meaning | P0 |
| F4 | Mark as Learned | Per-verse toggle button/checkbox to mark a verse as learned/unlearned | P0 |
| F5 | Sukta Progress Bar | Visual bar on the Sukta page showing X of N verses marked learned | P0 |
| F6 | Mandala Progress | Aggregate progress indicator on the Mandala listing page | P0 |
| F7 | Persistent Progress | All learned-verse state saved to localStorage, restored on revisit | P0 |
| F8 | Previous/Next Navigation | Nav arrows/buttons to move between suktas sequentially | P0 |
| F9 | Search | Search by keyword (meaning/deity), sukta number, or rishi name | P1 |
| F10 | Sukta Metadata | Display: Mandala, Sukta #, Deity (Devata), Seer (Rishi), Metre (Chhandas) | P1 |
| F11 | Overall Dashboard | Single page showing progress across all 10 Mandalas as progress bars | P1 |
| F12 | Reset Progress | Reset learned status for individual sukta or entire Mandala | P1 |
| F13 | Hide/Show Toggle | Toggle IAST or meaning visibility for self-testing | P2 |
| F14 | Verse Notes | Personal freetext notes per verse, stored in localStorage | P2 |

### User Flows

**Happy Path: Study a Sukta**
1. User lands on homepage — sees Mandala grid (1–10) with overall progress
2. User selects Mandala 1 — sees list of all 191 suktas with progress bars
3. User clicks Sukta 1.1 (Agni Sukta) — opens Verse Reader
4. Verse Reader shows Devanagari + IAST + English meaning per verse, stacked vertically
5. User reads a verse, clicks "Mark as Learned" checkbox
6. Sukta progress bar updates (e.g., 1/9 verses)
7. User clicks "Next Sukta" → advances to Sukta 1.2
8. On return visit, learned state is restored from localStorage

**Search Flow**
1. User types "Agni" in search bar
2. Results show matching suktas with deity/rishi match highlighted
3. User clicks result → lands directly on that sukta

---

## 6. Non-Functional Requirements

- **Performance:** Page loads < 2s on a 4G connection; verse data loaded per-sukta (not all at once)
- **Accessibility:** WCAG 2.1 AA — sufficient color contrast for Devanagari and Latin scripts; keyboard navigable
- **Font Rendering:** Devanagari script must render correctly (use Noto Sans Devanagari or similar Google Font); IAST diacritics must render precisely
- **Offline-friendly:** After first load, progress and visited suktas should work without network (consider static site with service worker)
- **Browser Support:** Chrome, Firefox, Safari (desktop + mobile), iOS 16+, Android Chrome
- **Data Integrity:** localStorage progress keys namespaced to avoid conflicts (e.g., `vs_rv_1_1_v3` for Rigveda Mandala 1, Sukta 1, Verse 3)
- **No Backend Required (v1):** All data served as static JSON; no server-side processing

---

## 7. Technical Recommendations

### Recommended Stack

- **Frontend:** Next.js 14+ (App Router) + TypeScript + Tailwind CSS
  - *Reason:* Static site generation (SSG) per sukta page; excellent font/rendering support; fast navigation
- **Data Layer:** Static JSON files per Mandala/Sukta (no database)
  - *Reason:* The Rigveda corpus is fixed and well-structured; static JSON is fast, versionable, and free to serve
- **Progress State:** React Context + localStorage
  - *Reason:* No backend needed; survives page refresh; privacy-preserving
- **Fonts:** Google Fonts — Noto Sans Devanagari + Noto Serif (for IAST)
- **Search:** Fuse.js (client-side fuzzy search over sukta metadata JSON)
  - *Reason:* No search backend needed; corpus is small enough (~1028 entries) for in-memory search
- **Hosting:** Vercel (free tier, perfect for Next.js static export)

### Data Source
- Vedic corpus data (Devanagari + IAST + meaning) should be sourced from:
  - GRETIL (Göttingen Register of Electronic Texts in Indian Languages)
  - Sacred-texts.com (Ralph T.H. Griffith translation, public domain)
  - Vedic Heritage Portal (Government of India, open access)
- Data will be pre-processed into structured JSON: `{ mandala, sukta, verse, devanagari, iast, meaning, deity, rishi, metre }`

### Key Technical Decisions

1. **Static JSON over Database:** All 10,552 Rigveda verses served as pre-built JSON files. Eliminates backend complexity and hosting costs for v1.
2. **Per-sukta SSG pages:** Each of the 1028 suktas gets its own statically generated page for fast loads and potential SEO.
3. **localStorage for progress:** No auth required. Progress keys use a structured namespace to prevent collisions.
4. **Client-side search with Fuse.js:** The 1028-sukta index fits in memory; no Algolia or search service needed for v1.

---

## 8. Success Metrics

| Metric | Baseline | Target | Timeframe |
|--------|----------|--------|-----------|
| Verses marked as learned (total across users) | 0 | 10,000 | Month 1 |
| Average suktas viewed per session | — | ≥ 3 | Month 1 |
| Users who return after Day 1 (retention) | — | 30% | Month 1 |
| Full sukta completion rate (all verses marked) | — | 20% of viewed suktas | Month 2 |
| Page load time (Sukta Reader) | — | < 1.5s | Launch |

---

## 9. Out of Scope (v1)

- Samaveda, Yajurveda, Atharvaveda (future versions)
- Audio recitation / pronunciation playback
- User accounts or cross-device sync
- Community features (comments, forums)
- Word-by-word grammatical breakdown (anvaya)
- Spaced repetition / quiz system
- Mobile app (iOS/Android native)
- Multiple English translations (v1 uses one translation)
- Multiple IAST schemes (only standard IAST in v1)

---

## 10. Open Questions

1. **Data licensing:** Which specific edition/translation of the Rigveda will be used for the English meaning? (Griffith is public domain; others may require permission)
2. **Devanagari source:** Will Devanagari text be sourced from an existing digital corpus, or will IAST be used as the canonical form and Devanagari generated via transliteration?
3. **Verse numbering:** Use standard Aufrecht numbering (Mandala.Sukta.Verse) or a running global verse number?
4. **Homepage design:** Should the homepage be a Mandala grid, or a "featured sukta of the day" editorial layout?
5. **Progress reset UX:** Should reset be per-verse, per-sukta, per-mandala, or global — or all of the above?

---

## 11. Milestones

| Milestone | Description | Target |
|-----------|-------------|--------|
| M1 | Data pipeline: JSON files for all 1028 suktas (Devanagari + IAST + meaning + metadata) | Week 1 |
| M2 | Core UI: Mandala browser → Sukta listing → Verse Reader (read-only) | Week 2 |
| M3 | Progress system: Mark as learned + progress bars + localStorage persistence | Week 3 |
| M4 | Search + navigation + Mandala dashboard | Week 3–4 |
| M5 | Polish, accessibility audit, mobile responsiveness, deploy to Vercel | Week 4–5 |
