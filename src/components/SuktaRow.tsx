import Link from 'next/link'
import { ProgressBar } from './ProgressBar'
import type { SuktaMeta } from '@/types'

interface Props {
  mandalaId: number
  sukta: SuktaMeta
}

export function SuktaRow({ mandalaId, sukta }: Props) {
  return (
    <Link
      href={`/sukta/${mandalaId}/${sukta.sukta}`}
      className="group flex items-center gap-4 rounded-xl border border-stone-100 bg-white px-5 py-4 transition-all hover:border-saffron-400 hover:shadow-sm"
    >
      {/* Sukta number badge */}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-sm font-bold text-stone-600 group-hover:bg-saffron-50 group-hover:text-saffron-700">
        {sukta.sukta}
      </span>

      {/* Sukta metadata */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-semibold text-stone-900">{sukta.deity}</span>
          <span className="text-xs text-stone-400">·</span>
          <span className="text-xs text-stone-500">{sukta.rishi}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-3">
          <span className="text-xs text-stone-400">{sukta.metre}</span>
          <span className="text-xs text-stone-400">·</span>
          <span className="text-xs text-stone-400">{sukta.verseCount} verses</span>
        </div>
      </div>

      {/* Progress bar — stub until M3 */}
      <div className="hidden w-24 shrink-0 sm:block">
        <ProgressBar learned={0} total={sukta.verseCount} size="sm" />
      </div>

      <svg
        className="h-4 w-4 shrink-0 text-stone-300 group-hover:text-saffron-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  )
}
