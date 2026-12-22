import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Clock3,
  Command,
  CornerDownLeft,
  Home,
  Info,
  LayoutDashboard,
  Mail,
  Search,
  Shapes,
  UserRound,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { categories, courses } from '../data/courses.js'
import { instructors } from '../data/instructors.js'

const RECENT_SEARCHES_KEY = 'learnsphere-recent-searches'
const RECENT_SEARCH_LIMIT = 5

const pages = [
  { label: 'Home', to: '/', icon: Home, keywords: 'home landing' },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, keywords: 'dashboard progress analytics' },
  { label: 'About', to: '/about', icon: Info, keywords: 'about mission story' },
  { label: 'Contact', to: '/contact', icon: Mail, keywords: 'contact support help' },
]

function readRecentSearches() {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) ?? '[]')
    return Array.isArray(stored) ? stored.filter((item) => typeof item === 'string').slice(0, RECENT_SEARCH_LIMIT) : []
  } catch {
    return []
  }
}

function highlightMatch(text, query) {
  if (!query.trim()) return text

  const escapedQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escapedQuery})`, 'ig'))

  return parts.map((part, index) => (
    part.toLowerCase() === query.trim().toLowerCase()
      ? <mark key={`${part}-${index}`} className="rounded bg-accent-100 px-0.5 text-accent-800 dark:bg-accent-300/25 dark:text-accent-100">{part}</mark>
      : part
  ))
}

function getMatchingSnippet(text, query) {
  const matchIndex = text.toLocaleLowerCase().indexOf(query)
  if (matchIndex < 0) return text

  const start = Math.max(0, matchIndex - 32)
  const end = Math.min(text.length, matchIndex + query.length + 48)
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
}

function SearchResult({ item, query, active, onActivate, onHover }) {
  const Icon = item.icon

  return (
    <div
      id={item.optionId}
      role="option"
      aria-selected={active}
      onMouseDown={(event) => event.preventDefault()}
      onMouseEnter={onHover}
      onClick={onActivate}
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
        active ? 'bg-accent-50 dark:bg-accent-900/35' : 'hover:bg-soft'
      }`}
    >
      {item.photo ? (
        <img src={item.photo} alt="" className="size-8 shrink-0 rounded-lg object-cover" loading="lazy" />
      ) : (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-soft text-muted">
          <Icon size={16} aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-content">{highlightMatch(item.label, query)}</span>
        {item.description && <span className="mt-0.5 block truncate text-xs text-muted">{highlightMatch(item.description, query)}</span>}
      </span>
      {item.trailing && <span className="shrink-0 text-[11px] text-faint">{highlightMatch(item.trailing, query)}</span>}
    </div>
  )
}

function SearchGroup({ group, query, activeIndex, optionOffset, optionIdPrefix, onActivate, onHover, onClearRecent }) {
  return (
    <section role="group" aria-label={group.title} className="px-2 pb-2">
      <div className="flex min-h-9 items-center justify-between px-3 pt-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">{group.title}</h3>
        {group.title === 'Recent searches' && group.items.length > 0 && (
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClearRecent}
            className="min-h-8 rounded-lg px-2 text-xs text-muted transition hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
          >
            Clear
          </button>
        )}
      </div>
      {group.items.length > 0 ? group.items.map((item, index) => {
        const itemIndex = optionOffset + index
        return (
          <SearchResult
            key={item.key}
            item={{ ...item, optionId: `learnsphere-search-option-${optionIdPrefix}-${itemIndex}` }}
            query={query}
            active={itemIndex === activeIndex}
            onActivate={() => onActivate(item)}
            onHover={() => onHover(itemIndex)}
          />
        )
      }) : (
        <p className="px-3 py-3 text-xs text-muted">No recent searches yet.</p>
      )}
    </section>
  )
}

function SearchResults({
  groups,
  query,
  showNoResults,
  optionIdPrefix,
  activeIndex,
  onActivate,
  onHover,
  onClearRecent,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-slate-950/10">
      <div className="max-h-[min(65vh,460px)] overflow-y-auto py-1">
        {showNoResults && (
          <div className="px-5 py-5">
            <p className="text-sm font-semibold text-content">No results for “{query}”</p>
            <p className="mt-1 text-xs leading-5 text-muted">Try a different word or explore one of these popular categories.</p>
          </div>
        )}
        {groups.length > 0 ? groups.map((group, groupIndex) => {
          const currentOffset = groups
            .slice(0, groupIndex)
            .reduce((offset, previousGroup) => offset + previousGroup.items.length, 0)
          return (
            <SearchGroup
              key={group.title}
              group={group}
              query={query}
              activeIndex={activeIndex}
              optionOffset={currentOffset}
              optionIdPrefix={optionIdPrefix}
              onActivate={onActivate}
              onHover={onHover}
              onClearRecent={onClearRecent}
            />
          )
        }) : !showNoResults ? (
          <div className="px-5 py-5">
            <p className="text-sm text-muted">Start typing to search courses, instructors, categories, and pages.</p>
          </div>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line bg-soft/60 px-3 py-2">
        <div className="flex items-center gap-3 text-[10px] text-faint">
          <span className="inline-flex items-center gap-1"><ArrowUp size={12} /><ArrowDown size={12} /> Navigate</span>
          <span className="inline-flex items-center gap-1"><CornerDownLeft size={12} /> Open</span>
          <span className="hidden items-center gap-1 sm:inline-flex"><span className="rounded border border-line px-1">Esc</span> Close</span>
        </div>
      </div>
    </div>
  )
}

export default function CommandSearch() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const searchRootRef = useRef(null)
  const desktopInputRef = useRef(null)
  const mobileInputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState(readRecentSearches)

  const normalizedQuery = query.trim().toLocaleLowerCase()
  const groups = useMemo(() => {
    if (!normalizedQuery) {
      const recentItems = recentSearches.map((search, index) => ({
        key: `recent-${index}-${search}`,
        label: search,
        description: 'Search again',
        icon: Clock3,
        type: 'recent',
        searchTerm: search,
      }))
      const popularItems = [...courses]
        .sort((first, second) => second.studentCount - first.studentCount)
        .slice(0, 4)
        .map((course) => ({
          key: `popular-${course.id}`,
          label: course.title,
          description: course.instructor,
          trailing: course.category,
          icon: BookOpen,
          type: 'course',
          course,
        }))

      return [
        { title: 'Recent searches', items: recentItems },
        { title: 'Popular courses', items: popularItems },
      ]
    }

    const courseItems = courses
      .filter((course) => `${course.title} ${course.category} ${course.instructor} ${course.description}`.toLocaleLowerCase().includes(normalizedQuery))
      .map((course) => {
        const visibleText = `${course.title} ${course.category} ${course.instructor}`.toLocaleLowerCase()
        return {
          key: `course-${course.id}`,
          label: course.title,
          description: visibleText.includes(normalizedQuery)
            ? course.instructor
            : getMatchingSnippet(course.description, normalizedQuery),
          trailing: course.category,
          icon: BookOpen,
          type: 'course',
          course,
        }
      })
    const instructorItems = instructors
      .filter((instructor) => `${instructor.name} ${instructor.role} ${instructor.expertise}`.toLocaleLowerCase().includes(normalizedQuery))
      .map((instructor) => {
        const matchingDetail = [instructor.role, instructor.expertise]
          .find((detail) => detail.toLocaleLowerCase().includes(normalizedQuery)) ?? instructor.role
        return {
          key: `instructor-${instructor.id}`,
          label: instructor.name,
          description: getMatchingSnippet(matchingDetail, normalizedQuery),
          photo: instructor.photo,
          icon: UserRound,
          type: 'instructor',
          instructor,
        }
      })
    const categoryItems = categories
      .filter((category) => category !== 'All courses' && category.toLocaleLowerCase().includes(normalizedQuery))
      .map((category) => ({
        key: `category-${category}`,
        label: category,
        description: `${courses.filter((course) => course.category === category).length} courses`,
        icon: Shapes,
        type: 'category',
        category,
      }))
    const pageItems = pages
      .filter((page) => `${page.label} ${page.keywords}`.toLocaleLowerCase().includes(normalizedQuery))
      .map((page) => {
        const pageLabelMatches = page.label.toLocaleLowerCase().includes(normalizedQuery)
        return {
          key: `page-${page.label}`,
          label: page.label,
          description: pageLabelMatches ? 'Page' : getMatchingSnippet(page.keywords, normalizedQuery),
          icon: page.icon,
          type: 'page',
          page,
        }
      })

    return [
      { title: 'Courses', items: courseItems },
      { title: 'Instructors', items: instructorItems },
      { title: 'Categories', items: categoryItems },
      { title: 'Pages', items: pageItems },
    ].filter((group) => group.items.length > 0)
  }, [normalizedQuery, recentSearches])

  const suggestions = useMemo(() => {
    if (!normalizedQuery || groups.length) return []
    return categories
      .filter((category) => category !== 'All courses')
      .slice(0, 3)
      .map((category) => ({
        key: `suggestion-${category}`,
        label: category,
        description: 'Browse category',
        icon: Shapes,
        type: 'category',
        category,
      }))
  }, [groups.length, normalizedQuery])

  const visibleGroups = useMemo(() => (
    suggestions.length ? [{ title: 'Suggestions', items: suggestions }] : groups
  ), [groups, suggestions])
  const optionCount = visibleGroups.reduce((total, group) => total + group.items.length, 0)

  useEffect(() => {
    if (!isOpen) return
    const isMobile = window.matchMedia('(max-width: 639px)').matches
    const input = isMobile ? mobileInputRef.current : desktopInputRef.current
    input?.focus()
  }, [isOpen])

  useEffect(() => {
    function handleGlobalKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsOpen(true)
        return
      }

      if (event.key === 'Escape') setIsOpen(false)
    }

    function handleOutsidePointerDown(event) {
      if (!searchRootRef.current?.contains(event.target)) setIsOpen(false)
    }

    document.addEventListener('keydown', handleGlobalKeyDown)
    document.addEventListener('pointerdown', handleOutsidePointerDown)
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown)
      document.removeEventListener('pointerdown', handleOutsidePointerDown)
    }
  }, [])

  useEffect(() => {
    if (activeIndex < 0) return
    const viewport = window.matchMedia('(max-width: 639px)').matches ? 'mobile' : 'desktop'
    document.getElementById(`learnsphere-search-option-${viewport}-${activeIndex}`)?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  function rememberSearch(search) {
    const cleanSearch = search.trim()
    if (!cleanSearch) return
    const nextSearches = [cleanSearch, ...recentSearches.filter((item) => item.toLocaleLowerCase() !== cleanSearch.toLocaleLowerCase())]
      .slice(0, RECENT_SEARCH_LIMIT)
    setRecentSearches(nextSearches)
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(nextSearches))
    } catch (error) {
      console.warn('Could not save recent searches to localStorage.', error)
    }
  }

  function clearRecentSearches() {
    setRecentSearches([])
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY)
    } catch (error) {
      console.warn('Could not clear recent searches from localStorage.', error)
    }
  }

  function selectItem(item) {
    const searchToRemember = query.trim() || (item.type === 'recent' ? item.searchTerm : item.label)
    rememberSearch(searchToRemember)
    setIsOpen(false)
    setActiveIndex(-1)

    if (item.type === 'course') navigate(`/courses/${item.course.id}`)
    else if (item.type === 'category') navigate(`/courses?query=${encodeURIComponent(item.category)}`)
    else if (item.type === 'instructor') navigate(`/courses?query=${encodeURIComponent(item.instructor.name)}`)
    else if (item.type === 'page') navigate(item.page.to)
    else navigate(`/courses?query=${encodeURIComponent(item.searchTerm)}`)

    setQuery('')
  }

  function submitSearch(event) {
    event.preventDefault()
    const item = visibleGroups.flatMap((group) => group.items)[activeIndex]
    if (item) {
      selectItem(item)
      return
    }
    if (!query.trim()) return

    rememberSearch(query)
    navigate(`/courses?query=${encodeURIComponent(query.trim())}`)
    setQuery('')
    setIsOpen(false)
  }

  function handleInputKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((current) => {
        if (!optionCount) return -1
        if (event.key === 'ArrowDown') return current < 0 ? 0 : (current + 1) % optionCount
        return current < 0 ? optionCount - 1 : (current - 1 + optionCount) % optionCount
      })
    }
    if (event.key === 'Enter') submitSearch(event)
  }

  function handleQueryChange(event) {
    setQuery(event.target.value)
    setActiveIndex(-1)
    setIsOpen(true)
  }

  const resultsPanel = (inputId) => (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={inputId}
          initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
          transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
          className="absolute left-0 right-0 top-[calc(100%+10px)] z-[70] w-[min(90vw,480px)] overflow-hidden rounded-2xl"
        >
          <SearchResults
            groups={visibleGroups}
            query={query}
            showNoResults={Boolean(normalizedQuery && groups.length === 0)}
            optionIdPrefix="desktop"
            activeIndex={activeIndex}
            onActivate={selectItem}
            onHover={setActiveIndex}
            onClearRecent={clearRecentSearches}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div ref={searchRootRef}>
      <div className="relative hidden sm:block">
        <form
          role="search"
          onSubmit={submitSearch}
          className="flex h-11 w-[min(30vw,280px)] items-center gap-2 rounded-xl border border-line bg-soft px-3 transition hover:-translate-y-0.5 focus-within:border-accent-300 focus-within:bg-surface"
        >
          <Search size={16} aria-hidden="true" className="shrink-0 text-faint" />
          <input
            ref={desktopInputRef}
            id="learnsphere-desktop-search"
            aria-label="Search LearnSphere"
            aria-controls="learnsphere-desktop-search-results"
            aria-expanded={isOpen}
            aria-activedescendant={activeIndex >= 0 ? `learnsphere-search-option-desktop-${activeIndex}` : undefined}
            autoComplete="off"
            className="min-h-11 w-full min-w-0 bg-transparent text-sm text-content outline-none placeholder:text-faint focus-visible:outline-none"
            onChange={handleQueryChange}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search anything..."
            value={query}
          />
          <kbd className="hidden shrink-0 items-center gap-0.5 rounded-md border border-line bg-surface px-1.5 py-1 text-[10px] text-faint md:inline-flex">
            <Command size={10} aria-hidden="true" /> K
          </kbd>
        </form>
        <div id="learnsphere-desktop-search-results" role="listbox" aria-label="Search suggestions">
          {resultsPanel('desktop-results')}
        </div>
      </div>

      <button
        type="button"
        aria-label={isOpen ? 'Close search' : 'Open search'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-11 items-center justify-center rounded-xl text-muted transition hover:-translate-y-0.5 hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 sm:hidden"
      >
        {isOpen ? <X size={19} /> : <Search size={18} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[80] bg-slate-950/35 backdrop-blur-[2px] sm:hidden"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false)
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
              className="border-b border-line bg-surface px-3 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] shadow-xl"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <form role="search" onSubmit={submitSearch} className="flex min-h-12 items-center gap-2 rounded-xl border border-line bg-soft px-3">
                <Search size={17} aria-hidden="true" className="shrink-0 text-faint" />
                <input
                  ref={mobileInputRef}
                  id="learnsphere-mobile-search"
                  aria-label="Search LearnSphere"
                  aria-controls="learnsphere-mobile-search-results"
                  aria-expanded={isOpen}
                  aria-activedescendant={activeIndex >= 0 ? `learnsphere-search-option-mobile-${activeIndex}` : undefined}
                  autoComplete="off"
                  className="min-h-11 w-full min-w-0 bg-transparent text-sm text-content outline-none placeholder:text-faint"
                  onChange={handleQueryChange}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Search anything..."
                  value={query}
                />
                <button type="button" aria-label="Close search" onClick={() => setIsOpen(false)} className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface">
                  <X size={17} />
                </button>
              </form>
              <div id="learnsphere-mobile-search-results" role="listbox" aria-label="Search suggestions" className="mt-2">
                <SearchResults
                  groups={visibleGroups}
                  query={query}
                  showNoResults={Boolean(normalizedQuery && groups.length === 0)}
                  optionIdPrefix="mobile"
                  activeIndex={activeIndex}
                  onActivate={selectItem}
                  onHover={setActiveIndex}
                  onClearRecent={clearRecentSearches}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
