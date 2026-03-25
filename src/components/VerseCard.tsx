import type { Verse } from '@/types'

interface Props {
  verse: Verse
  mandala: number
  sukta: number
}

export function VerseCard({ verse, mandala, sukta }: Props) {
  const verseId = `rv-${mandala}-${sukta}-${verse.verse}`

  return (
    <article
      id={verseId}
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm scroll-mt-24"
    >
      {/* Verse number */}
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-saffron-50 text-xs font-bold text-saffron-700">
          {verse.verse}
        </span>
        <span className="text-xs font-medium text-stone-400 tracking-wide">
          RV {mandala}.{sukta}.{verse.verse}
        </span>
        {/* Mark as learned — placeholder for M3 */}
        <button
          disabled
          aria-label="Mark as learned (coming soon)"
          title="Progress tracking coming soon"
          className="ml-auto flex items-center gap-1.5 rounded-full border border-stone-200 px-3 py-1 text-xs text-stone-400 cursor-default"
        >
          <span className="h-3.5 w-3.5 rounded-full border border-stone-300 inline-block" />
          Mark learned
        </button>
      </div>

      {/* Devanagari */}
      <p
        className="mb-3 text-2xl leading-relaxed text-stone-900"
        lang="sa"
        style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
      >
        {verse.devanagari}
      </p>

      {/* IAST */}
      <p
        className="mb-3 text-base italic leading-relaxed text-stone-600"
        lang="sa-Latn"
        style={{ fontFamily: 'var(--font-noto-serif), serif' }}
      >
        {verse.iast}
      </p>

      {/* Meaning */}
      <div className="border-t border-stone-100 pt-3">
        <p className="text-sm leading-7 text-stone-700">{verse.meaning}</p>
      </div>
    </article>
  )
}
