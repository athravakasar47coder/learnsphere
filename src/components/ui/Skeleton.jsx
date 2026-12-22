export default function Skeleton({ className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded-lg bg-soft transition duration-200 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 ${className}`}
      {...props}
    />
  )
}
