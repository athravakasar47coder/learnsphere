import { useId } from 'react'

export default function Tooltip({ content, children, side = 'top', className = '' }) {
  const tooltipId = useId()
  const position =
    side === 'bottom'
      ? 'left-1/2 top-full mt-2 -translate-x-1/2'
      : side === 'left'
        ? 'right-full top-1/2 mr-2 -translate-y-1/2'
        : side === 'right'
          ? 'left-full top-1/2 ml-2 -translate-y-1/2'
          : 'bottom-full left-1/2 mb-2 -translate-x-1/2'

  return (
    <span className={`group relative inline-flex rounded-lg focus-within:z-10 ${className}`}>
      <span
        tabIndex={0}
        aria-describedby={tooltipId}
        className="inline-flex rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        {children}
      </span>
      <span
        id={tooltipId}
        role="tooltip"
        className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100 ${position}`}
      >
        {content}
      </span>
    </span>
  )
}
