import { useId } from 'react'

export default function Input({
  label,
  hint,
  error,
  id: providedId,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const id = providedId ?? generatedId
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className="grid gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-content">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className={`min-h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-content shadow-sm transition duration-200 placeholder:text-faint hover:border-line-strong focus:border-accent-500 focus:outline-none focus:ring-4 focus:ring-accent-500/10 ${
          error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-line'
        } ${className}`}
        {...props}
      />
      {hint && !error && <p id={hintId} className="text-xs text-muted">{hint}</p>}
      {error && <p id={errorId} className="text-xs font-medium text-rose-600 dark:text-rose-300">{error}</p>}
    </div>
  )
}
