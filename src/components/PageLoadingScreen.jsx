import { motion, useReducedMotion } from 'framer-motion'
import brandMark from '../assets/learnsphere-mark.svg'

export default function PageLoadingScreen() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-busy="true"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[50vh] items-center justify-center px-4 py-12"
    >
      <div className="flex w-full max-w-sm items-center gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
        <img src={brandMark} alt="" className="size-12 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold text-content">Preparing your learning space</p>
          <p className="mt-1 text-xs leading-5 text-muted">Getting your next page ready…</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-soft">
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { width: '18%' }}
              animate={{ width: prefersReducedMotion ? '100%' : ['18%', '88%'] }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              className="h-full rounded-full bg-accent-500"
            />
          </div>
        </div>
        <span aria-hidden="true" className="size-5 shrink-0 animate-spin rounded-full border-2 border-accent-200 border-t-accent-600 dark:border-accent-800 dark:border-t-accent-300" />
      </div>
    </motion.div>
  )
}
