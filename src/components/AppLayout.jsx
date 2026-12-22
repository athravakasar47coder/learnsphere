import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ScrollRestoration, useLocation, useOutlet } from 'react-router-dom'
import MobileBottomNav from './MobileBottomNav.jsx'
import Sidebar from './Sidebar.jsx'
import ScrollToTopButton from './ScrollToTopButton.jsx'
import SiteFooter from './SiteFooter.jsx'
import Topbar from './Topbar.jsx'

export default function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const outlet = useOutlet()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!drawerOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event) {
      if (event.key === 'Escape') setDrawerOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [drawerOpen])

  return (
    <div className="min-h-dvh bg-canvas text-content transition-colors duration-200 lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[120] rounded-xl bg-surface px-4 py-3 font-semibold text-content shadow-card focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-accent-500"
      >
        Skip to content
      </a>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((collapsed) => !collapsed)}
        drawerOpen={drawerOpen}
        onCloseDrawer={() => setDrawerOpen(false)}
      />
      <div className="min-h-dvh min-w-0">
        <Topbar onOpenMenu={() => setDrawerOpen(true)} />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1600px] px-4 pb-24 pt-5 sm:px-7 sm:pb-24 sm:pt-7 lg:px-9 lg:pb-10 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
        <SiteFooter />
      </div>
      <MobileBottomNav />
      <ScrollToTopButton />
      <ScrollRestoration />
    </div>
  )
}
