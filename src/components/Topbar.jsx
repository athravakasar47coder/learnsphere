import { useEffect, useRef, useState } from 'react'
import { Bell, BookOpen, ChevronDown, CircleHelp, Mail, Menu, UserRound } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { getCourseById } from '../data/courses.js'
import { notifications } from '../data/notifications.js'
import { useStudentProfile } from '../hooks/useStudentProfile.js'
import Avatar from './ui/Avatar.jsx'
import CommandSearch from './CommandSearch.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const pageTitles = {
  '/': 'Home',
  '/dashboard': 'Dashboard',
  '/courses': 'Courses',
  '/about': 'About',
  '/contact': 'Contact',
  '/my-learning': 'My learning',
  '/design-system': 'Design system preview',
}

export default function Topbar({ onOpenMenu }) {
  const { profile } = useStudentProfile()
  const location = useLocation()
  const menuRef = useRef(null)
  const [openMenu, setOpenMenu] = useState(null)
  const [today] = useState(() =>
    new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()),
  )
  const courseId = location.pathname.startsWith('/courses/') ? location.pathname.split('/')[2] : null
  const title = pageTitles[location.pathname]
    ?? getCourseById(courseId)?.title
    ?? (courseId ? 'Course not found' : 'Page not found')
  const unreadCount = notifications.filter((notification) => notification.unread).length

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setOpenMenu(null)
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpenMenu(null)
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 flex min-h-16 items-center gap-2 border-b border-line bg-surface/95 px-2 py-2 backdrop-blur-xl transition-colors duration-200 sm:min-h-[72px] sm:gap-4 sm:px-6 lg:px-9">
      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={onOpenMenu}
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-muted transition hover:-translate-y-0.5 hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 lg:hidden"
      >
        <Menu size={20} />
      </button>
      <div className="min-w-0 flex-1 sm:flex-initial">
        <p className="hidden text-xs font-medium text-faint sm:block">{today}</p>
        <h1 className="truncate font-display text-base font-semibold tracking-tight text-content sm:mt-0.5 sm:text-lg">{title}</h1>
      </div>

      <div ref={menuRef} className="relative ml-auto flex shrink-0 items-center gap-0.5 sm:gap-2.5">
        <CommandSearch key={`${location.pathname}${location.search}`} />
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={openMenu === 'notifications'}
            aria-controls="notifications-menu"
            onClick={() => setOpenMenu((menu) => (menu === 'notifications' ? null : 'notifications'))}
            className="relative flex size-11 items-center justify-center rounded-xl text-muted transition hover:-translate-y-0.5 hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex min-w-4 items-center justify-center rounded-full bg-accent-600 px-1 text-[9px] font-bold text-white ring-2 ring-surface">
                {unreadCount}
              </span>
            )}
          </button>
          {openMenu === 'notifications' && (
            <div id="notifications-menu" className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(88vw,320px)] overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-slate-950/10">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-sm font-semibold text-content">Notifications</p>
                <span className="rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700 dark:text-accent-200">{unreadCount} new</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length > 0 ? notifications.map((notification) => (
                  <Link
                    key={notification.id}
                    to={notification.href}
                    onClick={() => setOpenMenu(null)}
                    className="flex gap-3 border-b border-line px-4 py-3 last:border-b-0 transition hover:bg-soft"
                  >
                    <span className="relative mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600 dark:text-accent-300">
                      <BookOpen size={15} />
                      {notification.unread && <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent-500 ring-2 ring-surface" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold leading-5 text-content">{notification.title}</span>
                        <span className="shrink-0 text-[10px] text-faint">{notification.time}</span>
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-4 text-muted">{notification.detail}</span>
                    </span>
                  </Link>
                )) : (
                  <p className="px-4 py-7 text-center text-sm text-muted">You’re all caught up.</p>
                )}
              </div>
            </div>
          )}
        </div>
        <ThemeToggle />
        <div className="relative">
          <button
            type="button"
            aria-label="Open student menu"
            aria-expanded={openMenu === 'profile'}
            aria-controls="student-menu"
            onClick={() => setOpenMenu((menu) => (menu === 'profile' ? null : 'profile'))}
            className="flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full p-0.5 transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          >
            <Avatar name={profile.name} src={profile.photo} size="sm" className="ring-0" />
            <ChevronDown size={14} className="hidden text-muted sm:block" />
          </button>
          {openMenu === 'profile' && (
            <div id="student-menu" className="absolute right-0 top-[calc(100%+12px)] z-50 w-60 overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-slate-950/10">
              <div className="flex items-center gap-3 border-b border-line p-4">
                <Avatar name={profile.name} src={profile.photo} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-content">{profile.name}</p>
                  <p className="truncate text-xs text-muted">{profile.email}</p>
                  <p className="mt-1 truncate text-[10px] text-faint">{profile.college} · {profile.batch}</p>
                </div>
              </div>
              <div className="p-1.5">
                <NavLink to="/my-learning" onClick={() => setOpenMenu(null)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-soft hover:text-content">
                  <UserRound size={16} /> My learning
                </NavLink>
                <NavLink to="/about" onClick={() => setOpenMenu(null)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-soft hover:text-content">
                  <CircleHelp size={16} /> About LearnSphere
                </NavLink>
                <NavLink to="/contact" onClick={() => setOpenMenu(null)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-soft hover:text-content">
                  <Mail size={16} /> Contact support
                </NavLink>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
