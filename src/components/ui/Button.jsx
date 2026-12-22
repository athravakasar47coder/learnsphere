const variants = {
  primary: 'border-transparent bg-accent-600 text-white shadow-sm hover:bg-accent-700 hover:shadow-md',
  secondary: 'border-line bg-surface text-content hover:bg-soft hover:shadow-sm',
  ghost: 'border-transparent bg-transparent text-muted hover:bg-soft hover:text-content',
  danger: 'border-transparent bg-rose-600 text-white hover:bg-rose-700 hover:shadow-md',
}

const sizes = {
  sm: 'min-h-11 px-3 text-xs',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-5 text-sm',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
