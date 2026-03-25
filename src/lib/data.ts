import fs from 'fs'
import path from 'path'
import type { MandalaIndex, MandalaData, Sukta } from '@/types'

const DATA_DIR = path.join(process.cwd(), 'public', 'data')

export function getMandalaIndex(): MandalaIndex {
  const file = path.join(DATA_DIR, 'index.json')
  return JSON.parse(fs.readFileSync(file, 'utf-8'))
}

export function getMandalaData(id: number): MandalaData {
  const file = path.join(DATA_DIR, 'mandalas', `${id}.json`)
  return JSON.parse(fs.readFileSync(file, 'utf-8'))
}

export function getSukta(mandala: number, sukta: number): Sukta | null {
  const file = path.join(DATA_DIR, 'suktas', `${mandala}`, `${sukta}.json`)
  if (!fs.existsSync(file)) return null
  return JSON.parse(fs.readFileSync(file, 'utf-8'))
}

export function getSuktaMeta(mandala: number, sukta: number) {
  const mandalaData = getMandalaData(mandala)
  return mandalaData.suktas.find((s) => s.sukta === sukta) ?? null
}

export function getAdjacentSuktas(mandala: number, sukta: number) {
  const mandalaIndex = getMandalaIndex()
  const currentMandala = mandalaIndex.mandalas.find((m) => m.id === mandala)
  if (!currentMandala) return { prev: null, next: null }

  const prev =
    sukta > 1
      ? { mandala, sukta: sukta - 1 }
      : mandala > 1
        ? {
            mandala: mandala - 1,
            sukta: mandalaIndex.mandalas.find((m) => m.id === mandala - 1)?.suktaCount ?? 1,
          }
        : null

  const next =
    sukta < currentMandala.suktaCount
      ? { mandala, sukta: sukta + 1 }
      : mandala < 10
        ? { mandala: mandala + 1, sukta: 1 }
        : null

  return { prev, next }
}
