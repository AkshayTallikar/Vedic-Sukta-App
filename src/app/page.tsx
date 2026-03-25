import { getMandalaIndex } from '@/lib/data'
import { MandalaCard } from '@/components/MandalaCard'

export default function HomePage() {
  const { mandalas } = getMandalaIndex()

  const totalSuktas = mandalas.reduce((sum, m) => sum + m.suktaCount, 0)
  const totalVerses = mandalas.reduce((sum, m) => sum + m.verseCount, 0)

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">Vedic Sukta</h1>
            <span className="text-sm text-stone-400">ऋग्वेद</span>
          </div>
          <p className="mt-1 text-sm text-stone-500">
            Study the Rigveda — {totalSuktas.toLocaleString()} suktas · {totalVerses.toLocaleString()} verses
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {/* Hero */}
        <section className="mb-10 rounded-2xl bg-gradient-to-br from-saffron-700 to-maroon-800 px-6 py-8 text-white sm:px-8">
          <p
            className="mb-2 text-3xl leading-snug"
            lang="sa"
            style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
          >
            अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।
          </p>
          <p className="text-sm italic text-saffron-100">
            agnimīḷe purohitaṃ yajñasya devamṛtvijam — RV 1.1.1
          </p>
          <p className="mt-2 text-sm text-white/80">
            &ldquo;I praise Agni, the household priest, divine minister of the sacrifice, the invoker.&rdquo;
          </p>
        </section>

        {/* Section heading */}
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold text-stone-900">The Ten Maṇḍalas</h2>
          <span className="text-sm text-stone-400">Select a maṇḍala to begin</span>
        </div>

        {/* Mandala grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mandalas.map((mandala) => (
            <MandalaCard key={mandala.id} mandala={mandala} />
          ))}
        </div>
      </main>
    </div>
  )
}
