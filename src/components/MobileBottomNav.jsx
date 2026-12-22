import { motion } from 'framer-motion'
import { BookOpen, CircleHelp, House, LayoutDashboard } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/', icon: House, end: true },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Courses', to: '/courses', icon: BookOpen },
  { label: 'About', to: '/about', icon: CircleHelp },
]

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-line bg-surface/95 px-2 pt-2 shadow-[0_-8px_24px_rgba(20,20,30,0.06)] backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 8px)' }}
    >
      {links.map(({ label, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          aria-label={label}
          className="relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-500"
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="active-bottom-navigation"
                  className="absolute inset-0 rounded-xl bg-accent-50 dark:bg-accent-900/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon size={19} className={`relative z-10 ${isActive ? 'text-accent-600 dark:text-accent-300' : 'text-muted'}`} />
              <span className={`relative z-10 truncate ${isActive ? 'font-semibold text-accent-700 dark:text-accent-200' : 'text-muted'}`}>
                {label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
