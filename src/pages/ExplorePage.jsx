import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import CourseCard from '../components/CourseCard.jsx'
import { categories, coursePublishedAt, courses } from '../data/courses.js'
import { useCourseWishlist } from '../hooks/useCourseWishlist.js'
import { useLearningProgress } from '../hooks/useLearningProgress.js'

const levels = ['All levels', ...new Set(courses.map((course) => course.level))]
const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'newest', label: 'Newest' },
]

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState('All courses')
  const [selectedLevel, setSelectedLevel] = useState('All levels')
  const [sortBy, setSortBy] = useState('popular')
  const [freeOnly, setFreeOnly] = useState(false)
  const query = searchParams.get('query') ?? ''
  const { enrolledCourseIds, enroll, getCourseProgress } = useLearningProgress()
  const { wishlist, toggleWishlist } = useCourseWishlist()
  const prefersReducedMotion = useReducedMotion()

  const filteredCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const results = courses.filter((course) => {
      const matchesCategory = selectedCategory === 'All courses' || course.category === selectedCategory
      const matchesLevel = selectedLevel === 'All levels' || course.level === selectedLevel
      const matchesPrice = !freeOnly || course.price === 'Free'
      const searchableText = `${course.title} ${course.category} ${course.instructor} ${course.description}`.toLowerCase()

      return matchesCategory && matchesLevel && matchesPrice && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })

    return results.sort((first, second) => {
      if (sortBy === 'rating') return second.rating - first.rating || second.studentCount - first.studentCount
      if (sortBy === 'newest') return new Date(coursePublishedAt[second.id]) - new Date(coursePublishedAt[first.id])
      return second.studentCount - first.studentCount
    })
  }, [freeOnly, query, selectedCategory, selectedLevel, sortBy])

  const hasActiveFilters = Boolean(query || selectedCategory !== 'All courses' || selectedLevel !== 'All levels' || freeOnly)

  function updateSearch(nextQuery) {
    setSearchParams((current) => {
      const nextParams = new URLSearchParams(current)
      if (nextQuery.trim()) nextParams.set('query', nextQuery)
      else nextParams.delete('query')
      return nextParams
    }, { replace: true })
  }

  function clearFilters() {
    setSelectedCategory('All courses')
    setSelectedLevel('All levels')
    setSortBy('popular')
    setFreeOnly(false)
    updateSearch('')
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-7"
    >
      <section className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent-50 via-surface to-violet-50 p-6 dark:from-accent-950/40 dark:via-surface dark:to-violet-950/30 sm:p-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full bg-accent-200/50 blur-3xl dark:bg-accent-700/15" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent-700 dark:text-accent-300">
            <Sparkles size={14} /> Find your next thing
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-content sm:text-4xl">
            Follow what <span className="text-accent-600 dark:text-accent-300">fascinates you.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            Hands-on courses, thoughtful teachers, and new skills for wherever you want to go.
          </p>
          <label className="mt-6 flex min-h-12 max-w-xl items-center gap-3 rounded-xl border border-line bg-surface px-4 shadow-sm transition focus-within:border-accent-400 focus-within:ring-4 focus-within:ring-accent-500/10">
            <Search size={18} aria-hidden="true" className="shrink-0 text-faint" />
            <input
              aria-label="Search courses"
              className="w-full bg-transparent text-sm text-content outline-none placeholder:text-faint"
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Try “design”, “data” or “React”"
              type="search"
              value={query}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear course search"
                onClick={() => updateSearch('')}
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-soft hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
              >
                <X size={15} />
              </button>
            )}
          </label>
        </div>
      </section>

      <section aria-labelledby="course-library-heading" className="space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 id="course-library-heading" className="font-display text-xl font-bold text-content">Explore the library</h3>
            <p className="mt-1 text-sm text-muted">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} to explore
              {wishlist.size > 0 && <span> · {wishlist.size} saved</span>}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-xs font-medium text-muted transition hover:border-line-strong">
              <span>Level</span>
              <select
                aria-label="Filter by level"
                value={selectedLevel}
                onChange={(event) => setSelectedLevel(event.target.value)}
                className="min-h-11 max-w-32 bg-transparent text-sm font-semibold text-content outline-none"
              >
                {levels.map((level) => <option key={level} value={level}>{level}</option>)}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-xs font-medium text-muted transition hover:border-line-strong">
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Sort</span>
              <select
                aria-label="Sort courses"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="min-h-11 max-w-36 bg-transparent text-sm font-semibold text-content outline-none"
              >
                {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 text-xs font-medium text-content transition hover:border-line-strong">
              <input
                type="checkbox"
                checked={freeOnly}
                onChange={(event) => setFreeOnly(event.target.checked)}
                className="size-4 accent-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              />
              Free only
            </label>
          </div>
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Filter by category">
          {categories.map((category) => {
            const isSelected = selectedCategory === category

            return (
              <button
                type="button"
                key={category}
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 ${
                  isSelected
                    ? 'border-accent-600 bg-accent-600 text-white shadow-sm'
                    : 'border-line bg-surface text-muted hover:border-accent-300 hover:text-content'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {filteredCourses.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{
                    layout: { duration: prefersReducedMotion ? 0 : 0.28, ease: 'easeOut' },
                    duration: prefersReducedMotion ? 0 : 0.2,
                    delay: prefersReducedMotion ? 0 : Math.min(index * 0.025, 0.2),
                  }}
                  className="min-w-0"
                >
                  <CourseCard
                    course={course}
                    enrolled={enrolledCourseIds.has(course.id)}
                    progress={getCourseProgress(course)}
                    onEnroll={(courseId) => enroll(courseId)}
                    wishlistSaved={wishlist.has(course.id)}
                    onToggleWishlist={toggleWishlist}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
            <div className="relative mx-auto flex size-20 items-center justify-center rounded-3xl bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300">
              <span aria-hidden="true" className="absolute -right-1 -top-1 size-4 rounded-full bg-violet-300/70 dark:bg-violet-500/40" />
              <BookOpen size={31} strokeWidth={1.6} />
            </div>
            <p className="mt-4 font-display text-lg font-bold text-content">No courses found</p>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted">
              Nothing matches those filters just yet. Try another search or clear a filter to keep exploring.
            </p>
            {hasActiveFilters && (
              <Button variant="secondary" className="mt-5" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </div>
        )}
      </section>
    </motion.div>
  )
}
