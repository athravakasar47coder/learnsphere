export default function Card({ as: Element = 'div', className = '', children, ...props }) {
  return (
    <Element
      className={`rounded-2xl border border-line bg-surface shadow-card transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 focus-within:ring-2 focus-within:ring-accent-500/30 ${className}`}
      {...props}
    >
      {children}
    </Element>
  )
}
