import ImageWithFallback from './ImageWithFallback.jsx'

const dimensions = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
  xl: 'size-20 text-2xl',
}

export default function Avatar({ src, name = 'Learner', size = 'md', className = '' }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent-100 font-semibold text-accent-700 ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:bg-accent-900/50 dark:text-accent-200 ${dimensions[size]} ${className}`}
    >
      <ImageWithFallback
        src={src}
        alt={name}
        className="size-full object-cover"
        fallbackClassName="text-content"
        fallbackContent={<span aria-hidden="true">{initials}</span>}
      />
    </span>
  )
}
