import { notFound } from 'next/navigation'
import { getMandalaIndex, getMandalaData } from '@/lib/data'
import { SuktaRow } from '@/components/SuktaRow'
import { Breadcrumb } from '@/components/Breadcrumb'
import { ProgressBar } from '@/components/ProgressBar'
import Link from 'next/link'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const mandalaId = parseInt(id)
  if (isNaN(mandalaId) || mandalaId < 1 || mandalaId > 10) return {}
  const { mandalas } = getMandalaIndex()
  const mandala = mandalas.find((m) => m.id === mandalaId)
  return {
    title: `${mandala?.name} — Vedic Sukta`,
    description: mandala?.description,
  }
}

export default async function MandalaPage({ params }: Props) {
  const { id } = await params
  const mandalaId = parseInt(id)

  if (isNaN(mandalaId) || mandalaId < 1 || mandalaId > 10) notFound()

  const { mandalas } = getMandalaIndex()
  const summary = mandalas.find((m) => m.id === mandalaId)
  if (!summary) notFound()

  const mandalaData = getMandalaData(mandalaId)

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-saffron-50 hover:text-saffron-600"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <span className="text-lg font-bold text-stone-900">Vedic Sukta</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <Breadcrumb
          crumbs={[
            { label: 'Home', href: '/' },
            { label: summary.name },
          ]}
        />

        {/* Mandala header */}
        <div className="mt-5 mb-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-saffron-600">
                Mandala {summary.id}
              </span>
              <h1 className="mt-1 text-2xl font-bold text-stone-900">{summary.name}</h1>
              <p className="mt-1.5 text-sm text-stone-600">{summary.description}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-2xl font-bold text-stone-900">{summary.suktaCount}</p>
              <p className="text-xs text-stone-500">suktas</p>
              <p className="mt-1 text-lg font-semibold text-stone-700">
                {summary.verseCount.toLocaleString()}
              </p>
              <p className="text-xs text-stone-500">verses</p>
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar learned={0} total={summary.verseCount} size="md" />
          </div>
        </div>

        {/* Sukta list */}
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-400">
          All Suktas
        </h2>
        <div className="flex flex-col gap-2">
          {mandalaData.suktas.map((sukta) => (
            <SuktaRow key={sukta.sukta} mandalaId={mandalaId} sukta={sukta} />
          ))}
        </div>
      </main>
    </div>
  )
}
