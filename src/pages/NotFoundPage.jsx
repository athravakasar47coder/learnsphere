import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, BookOpen, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'

export default function NotFoundPage() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex min-h-[55vh] max-w-3xl items-center justify-center py-8"
    >
      <Card className="relative w-full overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-accent-100/70 blur-3xl dark:bg-accent-900/35" />
        <div className="relative">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-accent-50 text-accent-700 dark:bg-accent-900/40 dark:text-accent-200">
            <Compass size={29} strokeWidth={1.7} />
          </span>
          <p className="mt-6 font-display text-6xl font-extrabold tracking-tight text-accent-600 dark:text-accent-300">404</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl">This page wandered off.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
            We couldn’t find that learning path. The good news: there’s always something new to explore.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button onClick={() => window.history.back()} variant="secondary">
              <ArrowLeft size={16} /> Go back
            </Button>
            <Link to="/courses" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              <BookOpen size={16} /> Explore courses
            </Link>
          </div>
          <Link to="/" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold text-muted hover:text-content">
            Return home
          </Link>
        </div>
      </Card>
    </motion.div>
  )
}
