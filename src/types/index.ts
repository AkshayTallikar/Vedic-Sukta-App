export interface Verse {
  verse: number
  devanagari: string
  iast: string
  meaning: string
}

export interface Sukta {
  sukta: number
  deity: string
  rishi: string
  metre: string
  verseCount: number
  verses: Verse[]
}

export interface SuktaMeta {
  sukta: number
  deity: string
  rishi: string
  metre: string
  verseCount: number
}

export interface MandalaData {
  id: number
  suktas: Sukta[]
}

export interface MandalaSummary {
  id: number
  name: string
  suktaCount: number
  verseCount: number
  description: string
}

export interface MandalaIndex {
  mandalas: MandalaSummary[]
}
