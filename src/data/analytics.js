import { courseCategories } from './courses.js'
import { weeklyStudyHours } from './dashboard.js'

export const analyticsRanges = [
  { value: '7d', label: '7 days', days: 7 },
  { value: '30d', label: '30 days', days: 30 },
  { value: '3m', label: '3 months', days: 90 },
]

const priorStudyWeeks = [
  { week: 'Sep 21', hours: 3.8 },
  { week: 'Sep 28', hours: 4.4 },
  { week: 'Oct 5', hours: 4.6 },
  { week: 'Oct 12', hours: 5.3 },
  { week: 'Oct 19', hours: 5.7 },
]

export const studyHoursByRange = {
  '7d': [1.4, 1.8, 1.2, 2.4, 1.5, 3.0, 2.2].map((hours, index) => {
    const date = new Date()
    date.setDate(date.getDate() - 6 + index)
    return { label: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date), hours }
  }),
  '30d': weeklyStudyHours.slice(-4).map(({ week, hours }) => ({ label: week, hours })),
  '3m': [...priorStudyWeeks, ...weeklyStudyHours].map(({ week, hours }) => ({ label: week, hours })),
}

const categoryWeights = [0.24, 0.18, 0.15, 0.1, 0.08, 0.12, 0.08, 0.05]

export function getTimeSpentByCategory(range) {
  const totalHours = studyHoursByRange[range].reduce((total, week) => total + week.hours, 0)

  return courseCategories.map((category, index) => ({
    category,
    hours: Number((totalHours * categoryWeights[index]).toFixed(1)),
  }))
}

function localDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function seededValue(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

export function getYearlyActivity(currentStreak = 9, longestStreak = 16, year = new Date().getFullYear()) {
  const yearStart = new Date(year, 0, 1)
  const yearEnd = new Date(year, 11, 31)
  const calendarStart = new Date(yearStart)
  calendarStart.setDate(calendarStart.getDate() - ((calendarStart.getDay() + 6) % 7))
  const calendarEnd = new Date(yearEnd)
  const endWeekday = (calendarEnd.getDay() + 6) % 7
  calendarEnd.setDate(calendarEnd.getDate() + ((6 - endWeekday + 7) % 7))
  const calendarLength = Math.round((calendarEnd.getTime() - calendarStart.getTime()) / 86400000) + 1
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const latestDate = year === today.getFullYear()
    ? today
    : year < today.getFullYear() ? yearEnd : new Date(year, 0, 0)
  const weekdayActivity = [0.4, 0.52, 0.47, 0.56, 0.42, 0.3, 0.24]
  const busyWeeks = new Set([5, 6, 12, 17, 18, 25, 31, 32, 40, 41, 46])
  const quietWeeks = new Set([10, 11, 22, 29, 37, 48])
  const yearStartIndex = Math.round((yearStart.getTime() - calendarStart.getTime()) / 86400000)
  const validDays = Math.max(0, Math.round((latestDate.getTime() - yearStart.getTime()) / 86400000) + 1)
  const lastValidIndex = yearStartIndex + validDays
  const currentStreakStart = yearStartIndex + Math.max(0, validDays - Math.max(0, currentStreak))
  const historicalStreakStart = yearStartIndex
    + Math.max(0, Math.min(Math.floor(validDays * 0.48), validDays - Math.max(currentStreak, longestStreak) - 8))

  return Array.from({ length: calendarLength }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)
    const dateKey = localDateKey(date)
    const inYear = date.getFullYear() === year
    const dayOfWeek = (date.getDay() + 6) % 7
    const weekIndex = Math.floor(index / 7)
    const isInCurrentStreak = year === today.getFullYear()
      && index >= currentStreakStart
      && index < lastValidIndex
    const isInHistoricalStreak = index >= historicalStreakStart
      && index < historicalStreakStart + Math.max(0, longestStreak)
    const weekMultiplier = busyWeeks.has(weekIndex) ? 1.5 : quietWeeks.has(weekIndex) ? 0.55 : 1
    const activityChance = weekdayActivity[dayOfWeek] * weekMultiplier
    const hasActivity = inYear
      && date <= latestDate
      && (isInCurrentStreak || isInHistoricalStreak || seededValue(year * 1000 + index) < activityChance)
    const rawHours = hasActivity
      ? 0.5 + seededValue(year * 3000 + index * 7) * 1.8 + (busyWeeks.has(weekIndex) ? 0.6 : 0)
      : 0
    const hours = Number(rawHours.toFixed(1))
    const level = hours === 0 ? 0 : hours < 0.8 ? 1 : hours < 1.4 ? 2 : hours < 2.1 ? 3 : 4

    return { date: dateKey, inYear, dayOfWeek, weekIndex, hours, level }
  })
}

export function getDailyActivity(range, activity = [], targetHours) {
  const rangeLength = analyticsRanges.find((item) => item.value === range)?.days
  if (!rangeLength) throw new Error(`Unknown analytics range: ${range}`)

  const lastDay = new Date()
  lastDay.setHours(0, 0, 0, 0)
  const firstDay = new Date(lastDay)
  firstDay.setDate(firstDay.getDate() - rangeLength + 1)

  const calendarStart = new Date(firstDay)
  calendarStart.setDate(calendarStart.getDate() - ((calendarStart.getDay() + 6) % 7))
  const dayOffset = Math.round((firstDay.getTime() - calendarStart.getTime()) / 86400000)
  const calendarLength = Math.ceil((dayOffset + rangeLength) / 7) * 7
  const loggedDays = new Set(activity.map((item) => item.date))
  const weekdayHours = [0.8, 1.2, 0.9, 1.5, 1.1, 1.9, 2.1]

  const cells = Array.from({ length: calendarLength }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)
    const dateKey = localDateKey(date)
    const inRange = date >= firstDay && date <= lastDay
    const weekdayIndex = (date.getDay() + 6) % 7
    const isQuietDay = (date.getDate() + date.getMonth()) % 7 === 0
    const estimate = weekdayHours[weekdayIndex] + ((date.getDate() * 3 + date.getMonth()) % 4) * 0.2

    return {
      date: dateKey,
      inRange,
      estimatedHours: !inRange || (isQuietDay && !loggedDays.has(dateKey))
        ? 0
        : loggedDays.has(dateKey) ? Math.max(estimate, 1.2) : estimate,
    }
  })
  const estimatedTotal = cells.reduce((total, day) => total + day.estimatedHours, 0)
  const scale = targetHours && estimatedTotal > 0 ? targetHours / estimatedTotal : 1

  const scaledCells = cells.map(({ date, inRange, estimatedHours }) => {
    const hours = inRange ? Number((estimatedHours * scale).toFixed(1)) : 0
    const level = hours === 0 ? 0 : hours < 0.8 ? 1 : hours < 1.3 ? 2 : hours < 1.8 ? 3 : 4
    return { date, inRange, hours, level }
  })
  const roundedTotal = scaledCells.reduce((total, day) => total + day.hours, 0)
  const finalActiveCell = scaledCells.reduce(
    (latest, day, index) => day.inRange && day.hours > 0 ? index : latest,
    -1,
  )

  if (targetHours && finalActiveCell >= 0) {
    const adjustedHours = Number((scaledCells[finalActiveCell].hours + (targetHours - roundedTotal)).toFixed(1))
    scaledCells[finalActiveCell] = {
      ...scaledCells[finalActiveCell],
      hours: adjustedHours,
      level: adjustedHours === 0 ? 0 : adjustedHours < 0.8 ? 1 : adjustedHours < 1.3 ? 2 : adjustedHours < 1.8 ? 3 : 4,
    }
  }

  return scaledCells
}
