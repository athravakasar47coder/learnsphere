export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  className = '',
}) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0
  const percentage = (safeValue / safeMax) * 100

  return (
    <div className={`grid gap-2 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-3 text-xs">
          {label && <span className="font-medium text-muted">{label}</span>}
          {showValue && <span className="font-semibold tabular-nums text-content">{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? 'Progress'}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        className="h-2 overflow-hidden rounded-full bg-soft transition duration-200 hover:h-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        <div
          className="h-full rounded-full bg-accent-500 transition-[width] duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
