import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  ChevronLeft,
  CircleHelp,
  House,
  LayoutDashboard,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import brandMark from '../assets/learnsphere-mark.svg'

const navigation = [
  { label: 'Home', to: '/', icon: House, end: true },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Courses', to: '/courses', icon: BookOpen },
  { label: 'About', to: '/about', icon: CircleHelp },
  { label: 'Contact', to: '/contact', icon: Mail },
]

function NavigationLinks({ collapsed = false, onNavigate, mode }) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Main navigation">
      {navigation.map(({ label, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          title={collapsed ? label : undefined}
          aria-label={label}
          onClick={onNavigate}
          className={({ isActive }) =>
            `relative flex min-h-11 items-center gap-3 overflow-hidden rounded-xl px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 ${
              isActive ? 'text-accent-700 dark:text-accent-200' : 'text-muted hover:bg-soft hover:text-content'
            } ${collapsed ? 'justify-center px-0' : ''}`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId={`active-sidebar-${mode}`}
                  className="absolute inset-0 rounded-xl bg-accent-50 dark:bg-accent-900/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="relative z-10 shrink-0" size={19} strokeWidth={1.9} />
              <motion.span
                animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
                transition={{ duration: 0.18 }}
                className="relative z-10 overflow-hidden whitespace-nowrap"
              >
                {label}
              </motion.span>
              {isActive && !collapsed && mode === 'desktop' && (
                <motion.span
                  layoutId="sidebar-active-edge"
                  className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-accent-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {isActive && mode === 'mobile' && (
                <motion.span
                  layoutId="mobile-sidebar-active-edge"
                  className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-accent-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="sr-only">{isActive ? 'Current page' : ''}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function Brand({ collapsed = false, onNavigate, onClose }) {
  return (
    <div className={`mb-8 flex min-h-11 items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
      <NavLink to="/" onClick={onNavigate} aria-label="LearnSphere home" className="flex min-h-11 min-w-0 items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
        <img src={brandMark} alt="" className="size-9 shrink-0 rounded-xl" />
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap font-display text-lg font-semibold tracking-tight text-content"
            >
              Learn<span className="text-accent-600">Sphere</span>
            </motion.span>
          )}
        </AnimatePresence>
      </NavLink>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex size-11 items-center justify-center rounded-lg text-muted hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}

export default function Sidebar({ collapsed, onToggleCollapsed, drawerOpen, onCloseDrawer }) {
  const drawerRef = useRef(null)

  useEffect(() => {
    if (!drawerOpen) return undefined

    const previousFocus = document.activeElement
    drawerRef.current?.querySelector('button[aria-label="Close navigation menu"]')?.focus()

    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [drawerOpen])

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 76 : 256 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-surface px-3 py-6 lg:flex"
      >
        <Brand collapsed={collapsed} />
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">
            Workspace
          </p>
        )}
        <NavigationLinks collapsed={collapsed} mode="desktop" />

        <div className="mt-auto">
          {!collapsed && (
            <div className="mb-4 rounded-2xl border border-line bg-canvas p-4">
              <p className="text-sm font-semibold text-content">Keep your momentum</p>
              <p className="mt-1 text-xs leading-5 text-muted">A few minutes each day can take you somewhere new.</p>
            </div>
          )}
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-muted transition hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            {!collapsed && <span>Collapse sidebar</span>}
            {!collapsed && <ChevronLeft className="ml-auto" size={15} />}
          </button>
        </div>
      </motion.aside>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseDrawer}
              className="fixed inset-0 z-[70] bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              ref={drawerRef}
              onKeyDown={(event) => {
                if (event.key !== 'Tab' || !drawerRef.current) return

                const focusable = drawerRef.current.querySelectorAll('a[href], button:not([disabled])')
                const first = focusable[0]
                const last = focusable[focusable.length - 1]

                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault()
                  last?.focus()
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault()
                  first?.focus()
                }
              }}
              className="fixed inset-y-0 left-0 z-[80] flex w-[min(84vw,300px)] flex-col border-r border-line bg-surface px-5 py-5 shadow-2xl shadow-slate-950/10 lg:hidden"
            >
              <Brand onNavigate={onCloseDrawer} onClose={onCloseDrawer} />
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">Workspace</p>
              <NavigationLinks mode="mobile" onNavigate={onCloseDrawer} />
              <div className="mt-auto rounded-2xl border border-line bg-canvas p-4">
                <p className="text-sm font-semibold text-content">A little progress adds up.</p>
                <p className="mt-1 text-xs leading-5 text-muted">Your next good idea is just around the corner.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
