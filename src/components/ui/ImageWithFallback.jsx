import { useState } from 'react'

export default function ImageWithFallback({
  src,
  alt = '',
  className = '',
  fallbackClassName = '',
  fallbackContent,
  loading = 'lazy',
  decoding = 'async',
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : 'true'}
        className={`inline-flex items-center justify-center overflow-hidden bg-gradient-to-br from-accent-100 via-indigo-100 to-violet-200 text-accent-800 dark:from-accent-900/70 dark:via-indigo-950 dark:to-violet-900 ${className} ${fallbackClassName}`}
      >
        {fallbackContent}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => setFailedSrc(src)}
      className={className}
      {...props}
    />
  )
}
