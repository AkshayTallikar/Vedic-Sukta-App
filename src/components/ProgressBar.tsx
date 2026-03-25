interface Props {
  learned: number
  total: number
  size?: 'sm' | 'md'
}

export function ProgressBar({ learned, total, size = 'md' }: Props) {
  const pct = total > 0 ? Math.round((learned / total) * 100) : 0
  const height = size === 'sm' ? 'h-1.5' : 'h-2'

  return (
    <div className="w-full">
      <div className={`w-full ${height} rounded-full bg-stone-200 overflow-hidden`}>
        <div
          className={`${height} rounded-full bg-saffron-600 transition-all duration-300`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {size === 'md' && (
        <p className="mt-1 text-xs text-stone-500">
          {learned} / {total} verses learned
        </p>
      )}
    </div>
  )
}
