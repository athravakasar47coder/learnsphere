import { AlertTriangle, RotateCw } from 'lucide-react'
import Card from './ui/Card.jsx'

export default function ErrorFallback() {
  return (
    <main className="mx-auto flex min-h-[55vh] max-w-3xl items-center justify-center py-8">
      <Card className="relative w-full overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-accent-100/70 blur-3xl dark:bg-accent-900/35" />
        <div className="relative">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-accent-50 text-accent-700 dark:bg-accent-900/40 dark:text-accent-200">
            <AlertTriangle size={28} strokeWidth={1.7} />
          </span>
          <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl">
            Something went wrong
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
            This page couldn’t load as expected. Try reloading, or head back to LearnSphere Home.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            >
              <RotateCw size={16} /> Reload
            </button>
            <a
              href={import.meta.env.BASE_URL}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            >
              Go Home
            </a>
          </div>
        </div>
      </Card>
    </main>
  )
}
