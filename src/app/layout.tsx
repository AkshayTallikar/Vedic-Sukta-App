import type { Metadata } from 'next'
import { Noto_Sans_Devanagari, Noto_Serif } from 'next/font/google'
import './globals.css'

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600'],
  variable: '--font-noto-devanagari',
  display: 'swap',
})

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vedic Sukta — Rigveda Learning Platform',
  description:
    'Study all 1028 suktas of the Rigveda with Devanagari script, IAST transliteration, English meaning, and personal progress tracking.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sa"
      className={`${notoDevanagari.variable} ${notoSerif.variable} h-full`}
    >
      <body className="min-h-full bg-stone-50 text-stone-900 antialiased">{children}</body>
    </html>
  )
}
