import { useMemo, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const weekDays = ['Mon', '', 'Wed', '', 'Fri', '', '']
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatHours(hours) {
  if (hours === 1) return '1 hour'
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} hours`
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(`${date}T12:00:00`))
}

function summarizeActivity(days, year) {
  const totalHours = days.reduce((total, day) => total + day.hours, 0)
  let longestStreak = 0
  let streak = 0

  days.forEach((day) => {
    if (day.inYear && day.hours > 0) {
      streak += 1
      longestStreak = Math.max(longestStreak, streak)
    } else {
      streak = 0
    }
  })

  const today = new Date()
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  let lastActiveIndex = days.findIndex((day) => day.date === todayKey)
  if (lastActiveIndex < 0 || days[lastActiveIndex].hours === 0) lastActiveIndex -= 1

  let currentStreak = 0
  for (let index = lastActiveIndex; index >= 0 && days[index].inYear && days[index].hours > 0; index -= 1) {
    currentStreak += 1
  }

  return {
    totalHours: Number(totalHours.toFixed(1)),
    currentStreak,
    longestStreak,
    year,
  }
}

export default function ContributionHeatmap({ days, colors }) {
  const gridRef = useRef(null)
  const isInView = useInView(gridRef, { once: true, amount: 0.12 })
  const prefersReducedMotion = useReducedMotion()
  const year = Number(days.find((day) => day.inYear)?.date.slice(0, 4))
  const summary = useMemo(() => summarizeActivity(days, year), [days, year])
  const weekCount = Math.max(...days.map((day) => day.weekIndex)) + 1
  const monthLabels = Array.from({ length: 12 }, (_, monthIndex) => {
    const monthStart = `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`
    const firstDay = days.find((day) => day.date === monthStart)
    if (!firstDay) return null

    return {
      label: monthNames[monthIndex],
      weekIndex: firstDay.weekIndex,
    }
  }).filter(Boolean)

  return (
    <div ref={gridRef} className="mt-4">
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="min-w-0 rounded-xl bg-soft/75 px-3 py-2.5">
          <dt className="truncate text-[10px] font-medium text-muted sm:text-xs">Total this year</dt>
          <dd className="mt-1 font-display text-base font-bold tabular-nums text-content sm:text-lg">{summary.totalHours}h</dd>
        </div>
        <div className="min-w-0 rounded-xl bg-soft/75 px-3 py-2.5">
          <dt className="truncate text-[10px] font-medium text-muted sm:text-xs">Current streak</dt>
          <dd className="mt-1 font-display text-base font-bold tabular-nums text-content sm:text-lg">{summary.currentStreak} days</dd>
        </div>
        <div className="min-w-0 rounded-xl bg-soft/75 px-3 py-2.5">
          <dt className="truncate text-[10px] font-medium text-muted sm:text-xs">Longest streak</dt>
          <dd className="mt-1 font-display text-base font-bold tabular-nums text-content sm:text-lg">{summary.longestStreak} days</dd>
        </div>
      </dl>

      <div className="mt-4 flex min-w-0 items-start">
        <div
          aria-hidden="true"
          className="grid w-8 shrink-0 gap-[3px] pt-[25px] text-[9px] leading-3 text-faint"
          style={{ gridTemplateRows: 'repeat(7, 12px)' }}
        >
          {weekDays.map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
        </div>
        <div
          aria-label={`${summary.year} daily learning activity`}
          role="grid"
          className="contribution-scroll min-w-0 flex-1 overflow-x-auto"
        >
          <div className="contribution-scroll-content w-max">
            <div className="relative mb-2 h-4 text-[10px] leading-4 text-muted" style={{ width: `${weekCount * 15}px` }}>
              {monthLabels.map((month) => (
                <span key={`${month.label}-${month.weekIndex}`} className="absolute top-0" style={{ left: `${month.weekIndex * 15}px` }}>
                  {month.label}
                </span>
              ))}
            </div>
            <div
              className="grid w-max grid-flow-col gap-[3px]"
              style={{ gridTemplateRows: 'repeat(7, 12px)', gridAutoColumns: '12px' }}
            >
              {days.map((day) => {
                if (!day.inYear) return <span key={day.date} aria-hidden="true" className="size-3" />

                const tooltip = `${formatHours(day.hours)} on ${formatDate(day.date)}`
                const animationDelay = day.weekIndex * 0.008 + day.dayOfWeek * 0.001

                return (
                  <motion.button
                    key={day.date}
                    type="button"
                    role="gridcell"
                    aria-label={tooltip}
                    aria-rowindex={day.dayOfWeek + 1}
                    aria-colindex={day.weekIndex + 1}
                    title={tooltip}
                    data-tooltip={tooltip}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.55 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.28, zIndex: 2 }}
                    whileFocus={prefersReducedMotion ? undefined : { scale: 1.22, zIndex: 2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.14,
                      delay: prefersReducedMotion ? 0 : animationDelay,
                      ease: 'easeOut',
                    }}
                    className="contribution-cell size-3 rounded-[3px] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
                    style={{ backgroundColor: colors[day.level] }}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] text-faint">A full year of steady practice, pauses, and busy weeks.</p>
        <div aria-label="Activity level: less to more" className="flex items-center gap-1.5 text-[10px] text-muted">
          <span>Less</span>
          {colors.map((color, index) => (
            <span key={`${color}-${index}`} aria-hidden="true" className="size-3 rounded-[3px]" style={{ backgroundColor: color }} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
