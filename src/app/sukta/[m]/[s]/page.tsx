import { notFound } from 'next/navigation'
import { getMandalaIndex, getMandalaData, getSukta, getSuktaMeta, getAdjacentSuktas } from '@/lib/data'
import { VerseCard } from '@/components/VerseCard'
import { SuktaNav } from '@/components/SuktaNav'
import { ProgressBar } from '@/components/ProgressBar'
import { Breadcrumb } from '@/components/Breadcrumb'
import Link from 'next/link'

interface Props {
  params: Promise<{ m: string; s: string }>
}

export async function generateStaticParams() {
  const { mandalas } = getMandalaIndex()
  const params: { m: string; s: string }[] = []

  for (const mandala of mandalas) {
    try {
      const data = getMandalaData(mandala.id)
      for (const sukta of data.suktas) {
        params.push({ m: String(mandala.id), s: String(sukta.sukta) })
      }
    } catch {
      // Skip if mandala data file is missing
    }
  }

  return params
}

export async function generateMetadata({ params }: Props) {
  const { m, s } = await params
  const mandalaId = parseInt(m)
  const suktaId = parseInt(s)
  const meta = getSuktaMeta(mandalaId, suktaId)
  if (!meta) return {}
  return {
    title: `RV ${mandalaId}.${suktaId} — ${meta.deity} — Vedic Sukta`,
    description: `Rigveda ${mandalaId}.${suktaId}: ${meta.deity}. Rishi: ${meta.rishi}. Metre: ${meta.metre}. ${meta.verseCount} verses.`,
  }
}

export default async function SuktaPage({ params }: Props) {
  const { m, s } = await params
  const mandalaId = parseInt(m)
  const suktaId = parseInt(s)

  if (isNaN(mandalaId) || isNaN(suktaId) || mandalaId < 1 || mandalaId > 10 || suktaId < 1) {
    notFound()
  }

  const { mandalas } = getMandalaIndex()
  const mandalaSummary = mandalas.find((man) => man.id === mandalaId)
  if (!mandalaSummary) notFound()

  const suktaMeta = getSuktaMeta(mandalaId, suktaId)
  if (!suktaMeta) notFound()

  const suktaData = getSukta(mandalaId, suktaId)
  const { prev, next } = getAdjacentSuktas(mandalaId, suktaId)

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href={`/mandala/${mandalaId}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-saffron-50 hover:text-saffron-600"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-stone-700">
                RV {mandalaId}.{suktaId} — {suktaMeta.deity}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <Breadcrumb
          crumbs={[
            { label: 'Home', href: '/' },
            { label: mandalaSummary.name, href: `/mandala/${mandalaId}` },
            { label: `Sukta ${suktaId}` },
          ]}
        />

        {/* Sukta header card */}
        <div className="mt-5 mb-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-saffron-600">
                RV {mandalaId}.{suktaId}
              </span>
              <h1 className="mt-1 text-xl font-bold text-stone-900">{suktaMeta.deity}</h1>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron-50 text-sm font-bold text-saffron-700">
              {suktaId}
            </span>
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-stone-400">Ṛṣi (Seer)</dt>
              <dd className="font-medium text-stone-700">{suktaMeta.rishi}</dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">Chhandas (Metre)</dt>
              <dd className="font-medium text-stone-700">{suktaMeta.metre}</dd>
            </div>
            <div>
              <dt className="text-xs text-stone-400">Verses</dt>
              <dd className="font-medium text-stone-700">{suktaMeta.verseCount}</dd>
            </div>
          </dl>

          <div className="mt-4">
            <ProgressBar learned={0} total={suktaMeta.verseCount} />
          </div>
        </div>

        {/* Verse reader */}
        {suktaData ? (
          <div className="flex flex-col gap-4">
            {suktaData.verses.map((verse) => (
              <VerseCard
                key={verse.verse}
                verse={verse}
                mandala={mandalaId}
                sukta={suktaId}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
            <p
              className="mb-2 text-2xl text-stone-400"
              style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
            >
              ॥ आगामिनि ॥
            </p>
            <p className="text-sm text-stone-500">
              Verse data for this sukta is being prepared.
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Full corpus population is part of Milestone 1 (data pipeline).
            </p>
          </div>
        )}

        {/* Prev / Next navigation */}
        <div className="mt-8">
          <SuktaNav prev={prev} next={next} />
        </div>
      </main>
    </div>
  )
}
