import Link from 'next/link'

interface NavTarget {
  mandala: number
  sukta: number
}

interface Props {
  prev: NavTarget | null
  next: NavTarget | null
}

export function SuktaNav({ prev, next }: Props) {
  return (
    <nav className="flex items-center justify-between border-t border-stone-200 pt-6">
      {prev ? (
        <Link
          href={`/sukta/${prev.mandala}/${prev.sukta}`}
          className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm transition-all hover:border-saffron-400 hover:text-saffron-700"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          <span>
            RV {prev.mandala}.{prev.sukta}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/sukta/${next.mandala}/${next.sukta}`}
          className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm transition-all hover:border-saffron-400 hover:text-saffron-700"
        >
          <span>
            RV {next.mandala}.{next.sukta}
          </span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  )
}
