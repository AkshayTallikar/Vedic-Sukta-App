import Link from 'next/link'
import { ProgressBar } from './ProgressBar'
import type { MandalaSummary } from '@/types'

interface Props {
  mandala: MandalaSummary
}

export function MandalaCard({ mandala }: Props) {
  return (
    <Link
      href={`/mandala/${mandala.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all hover:border-saffron-500 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron-600">
            Mandala {mandala.id}
          </span>
          <h2 className="mt-0.5 text-lg font-bold text-stone-900">{mandala.name}</h2>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-50 text-sm font-bold text-saffron-700 group-hover:bg-saffron-100">
          {mandala.id}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-stone-600 line-clamp-2">{mandala.description}</p>

      <div className="mt-auto flex items-center gap-4 text-xs text-stone-500">
        <span>
          <strong className="font-semibold text-stone-700">{mandala.suktaCount}</strong> suktas
        </span>
        <span>
          <strong className="font-semibold text-stone-700">{mandala.verseCount.toLocaleString()}</strong> verses
        </span>
      </div>

      {/* Progress bar — 0% until M3 progress system is added */}
      <ProgressBar learned={0} total={mandala.verseCount} size="sm" />
    </Link>
  )
}
