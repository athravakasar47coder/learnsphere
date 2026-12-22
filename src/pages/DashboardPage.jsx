import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  GraduationCap,
  Mail,
  Medal,
  Pencil,
  Target,
  Timer,
  Trophy,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import Card from '../components/ui/Card.jsx'
import ContributionHeatmap from '../components/ContributionHeatmap.jsx'
import ImageWithFallback from '../components/ui/ImageWithFallback.jsx'
import Modal from '../components/ui/Modal.jsx'
import Skeleton from '../components/ui/Skeleton.jsx'
import { analyticsRanges, getDailyActivity, getTimeSpentByCategory, getYearlyActivity, studyHoursByRange } from '../data/analytics.js'
import { courses } from '../data/courses.js'
import {
  dashboardStats,
  quizScores,
  recentActivity,
  skillLevels,
  upcomingDeadlines,
} from '../data/dashboard.js'
import { useLearningProgress } from '../hooks/useLearningProgress.js'
import { useStudentProfile } from '../hooks/useStudentProfile.js'
import { useTheme } from '../hooks/useTheme.js'

const enrolledOn = (date) => new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`))
const categoryColors = {
  light: ['#7968e8', '#4295da', '#2da895', '#df9b32', '#c273c9', '#df6f8e', '#79a846', '#5678c8'],
  dark: ['#a99cff', '#6db7f4', '#51ceb4', '#f0b858', '#d999df', '#f189a3', '#a6cf6c', '#829ded'],
}

function AnalyticsPanel({ title, insight, className = '', children }) {
  return (
    <article className={`min-w-0 rounded-2xl border border-line bg-surface p-4 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-5 ${className}`}>
      <h3 className="font-display text-sm font-bold text-content">{title}</h3>
      {children}
      <p className="mt-3 text-xs leading-5 text-muted">{insight}</p>
    </article>
  )
}

function ChartEntrance({ children, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.12 })
  const prefersReducedMotion = useReducedMotion()

  return (
    <div ref={ref} className={className}>
      {isInView ? (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: 'easeOut' }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      ) : <div aria-hidden="true" className="h-full w-full" />}
    </div>
  )
}

function AnalyticsTooltip({ active, payload, label, valueFormatter }) {
  if (!active || !payload?.length) return null

  const item = payload[0]
  const datum = item.payload ?? {}
  const title = datum.courseTitle ?? datum.category ?? datum.name ?? label ?? item.name
  const value = valueFormatter ? valueFormatter(item.value, datum) : item.value

  return (
    <div className="min-w-36 rounded-xl border border-line bg-surface px-3 py-2.5 text-content shadow-card-hover">
      <p className="text-xs font-semibold">{title}</p>
      <div className="mt-1.5 flex items-center gap-2 text-xs text-muted">
        <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
        <span>{value}</span>
      </div>
    </div>
  )
}

function ChartLegend({ color, label }) {
  return (
    <div className="mt-2 flex items-center gap-2 text-[11px] font-medium text-muted">
      <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </div>
  )
}

function CountUp({ value, unit = '', decimalPlaces = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const numberFormatter = useMemo(
    () => new Intl.NumberFormat('en', {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }),
    [decimalPlaces],
  )
  const formattedCount = useTransform(count, (current) => `${numberFormatter.format(current)}${unit}`)

  useEffect(() => {
    if (!isInView) return undefined
    if (prefersReducedMotion) {
      count.set(value)
      return undefined
    }

    const controls = animate(count, value, { duration: 1.1, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, isInView, prefersReducedMotion, value])

  return <motion.span ref={ref}>{formattedCount}</motion.span>
}

function StatCard({ icon: Icon, label, value, unit, decimalPlaces = 0, note }) {
  return (
    <Card className="flex items-center gap-4 p-4 sm:p-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="mt-1 font-display text-xl font-bold tabular-nums text-content sm:text-2xl">
          <CountUp value={value} unit={unit} decimalPlaces={decimalPlaces} />
        </p>
        <p className="mt-1 text-[11px] leading-4 text-faint">{note}</p>
      </div>
    </Card>
  )
}

function AnimatedProgress({ value, label }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-muted">Course progress</span>
        <span className="font-semibold tabular-nums text-content">{value}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={`${label} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        className="h-2 overflow-hidden rounded-full bg-soft"
      >
        <motion.div
          initial={{ width: prefersReducedMotion ? `${value}%` : '0%' }}
          animate={{ width: `${value}%` }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut', delay: 0.12 }}
          className="h-full rounded-full bg-accent-500"
        />
      </div>
    </div>
  )
}

function LearningCard({ course, progress, nextLesson }) {
  return (
    <Card className="group p-4 sm:p-5">
      <div className="flex gap-4">
        <Link to={`/courses/${course.id}`} className="block h-24 w-28 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-36">
          <ImageWithFallback
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackClassName={`bg-gradient-to-br ${course.accent}`}
            loading="lazy"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-muted">{course.category} · {course.level}</p>
          <h3 className="mt-1 font-display text-sm font-semibold leading-5 text-content sm:text-base">{course.title}</h3>
          <p className="mt-1 truncate text-xs text-faint">with {course.instructor}</p>
        </div>
      </div>
      <div className="mt-4">
        <AnimatedProgress value={progress} label={course.title} />
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-3">
        <p className="min-w-0 flex-1 text-xs leading-5 text-muted">
          <span className="font-semibold text-content">Next lesson: </span>
          {nextLesson}
        </p>
        <Link
          to={`/courses/${course.id}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-accent-50 px-3 text-xs font-semibold text-accent-700 transition hover:-translate-y-0.5 hover:bg-accent-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-accent-200"
        >
          Resume <ArrowRight size={14} />
        </Link>
      </div>
    </Card>
  )
}

function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading your dashboard" className="space-y-6">
      <span className="sr-only">Loading your learning overview...</span>
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-6">
        <Skeleton className="size-16 shrink-0 rounded-full" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-3 w-36" />
          <Skeleton className="h-6 w-64 max-w-full" />
          <Skeleton className="h-3 w-48 max-w-full" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
            <Skeleton className="size-11 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <div className="space-y-3">
          <Skeleton className="h-7 w-48" />
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex gap-4">
                <Skeleton className="h-24 w-28 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-5 w-48 max-w-full" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </div>
              <Skeleton className="mt-4 h-2 w-full" />
            </div>
          ))}
        </div>
        <Skeleton className="min-h-72 w-full rounded-2xl" />
      </div>
    </div>
  )
}

function formatDueDate(daysFromNow) {
  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + daysFromNow)
  return new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(dueDate)
}

export default function DashboardPage() {
  const { profile, updateProfile } = useStudentProfile()
  const { enrolledCourseIds, getCompletedLessons, getCourseProgress } = useLearningProgress()
  const { theme } = useTheme()
  const [isLoading, setIsLoading] = useState(true)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [profileDraft, setProfileDraft] = useState({ name: '', email: '', college: '' })
  const [profileError, setProfileError] = useState('')
  const [analyticsRange, setAnalyticsRange] = useState('30d')
  const prefersReducedMotion = useReducedMotion()
  const enrolledCourses = courses.filter((course) => enrolledCourseIds.has(course.id))
  const enrolledCourseIdSet = enrolledCourseIds
  const filteredDeadlines = upcomingDeadlines.filter((deadline) => enrolledCourseIdSet.has(deadline.courseId))
  const rangeDetails = analyticsRanges.find((range) => range.value === analyticsRange)
  const chartColors = theme === 'dark'
    ? { text: '#c4c4d0', grid: '#4a4a59', accent: '#b3a5ff', active: '#d3cbff' }
    : { text: '#5c5b68', grid: '#d8d8e3', accent: '#6d5bd0', active: '#4f3da8' }
  const heatmapColors = theme === 'dark'
    ? ['#29282f', '#49416e', '#6858a8', '#8772db', '#aa96ff']
    : ['#ebedf0', '#d9d4fb', '#b9aaf5', '#927cf0', '#7058e6']
  const studyChartData = studyHoursByRange[analyticsRange]
  const studyHoursTotal = studyChartData.reduce((total, item) => total + item.hours, 0)
  const timeCategoryData = getTimeSpentByCategory(analyticsRange)
  const activityHeatmap = useMemo(
    () => getYearlyActivity(profile.learningStreak, profile.bestStreak),
    [profile.bestStreak, profile.learningStreak],
  )
  const rangeActivity = getDailyActivity(analyticsRange, recentActivity, studyHoursTotal)
  const latestQuizTimestamp = Math.max(...quizScores.map((quiz) => new Date(`${quiz.date}T12:00:00`).getTime()))
  const quizCutoff = latestQuizTimestamp - (rangeDetails.days - 1) * 86400000
  const shortCategoryNames = { 'Web Development': 'Web dev', 'Data Science': 'Data', 'Cyber Security': 'Security' }
  const quizChartData = quizScores
    .filter((quiz) => new Date(`${quiz.date}T12:00:00`).getTime() >= quizCutoff)
    .map((quiz) => {
      const course = courses.find((item) => item.id === quiz.courseId)

      return {
        ...quiz,
        courseTitle: course?.title ?? quiz.title,
        shortName: shortCategoryNames[course?.category] ?? course?.category ?? 'Course',
        percentage: Math.round((quiz.score / quiz.outOf) * 100),
      }
    })
  const latestTwoWeeks = studyHoursByRange['30d'].slice(-2).reduce((total, item) => total + item.hours, 0)
  const previousTwoWeeks = studyHoursByRange['30d'].slice(0, 2).reduce((total, item) => total + item.hours, 0)
  const weeklyIncrease = Math.round(((latestTwoWeeks - previousTwoWeeks) / previousTwoWeeks) * 100)
  const studyInsight = analyticsRange === '7d'
    ? `You studied ${Math.round(((dashboardStats.weeklyLearningHours - dashboardStats.lastWeekHours) / dashboardStats.lastWeekHours) * 100)}% more this week than last week.`
    : analyticsRange === '30d'
      ? `Your study time rose ${weeklyIncrease}% in the latest two weeks compared with the two before.`
      : `Your weekly study time grew from ${studyChartData[0].hours} to ${studyChartData[studyChartData.length - 1].hours} hours over this period.`
  const quizAverage = Math.round(quizChartData.reduce((total, quiz) => total + quiz.percentage, 0) / quizChartData.length)
  const bestQuiz = quizChartData.reduce((best, quiz) => quiz.percentage > best.percentage ? quiz : best, quizChartData[0])
  const topCategory = timeCategoryData.reduce((top, item) => item.hours > top.hours ? item : top, timeCategoryData[0])
  const strongestSkill = skillLevels.reduce((best, skill) => skill.score > best.score ? skill : best, skillLevels[0])
  const inRangeActivity = rangeActivity.filter((day) => day.inRange)
  const activeDays = inRangeActivity.filter((day) => day.hours > 0).length
  const activityHours = inRangeActivity.reduce((total, day) => total + day.hours, 0)
  const weeklyGoalProgress = Math.min(
    Math.round((dashboardStats.weeklyLearningHours / dashboardStats.weeklyGoalHours) * 100),
    100,
  )

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 420)
    return () => window.clearTimeout(timer)
  }, [])

  function openProfileEditor() {
    setProfileDraft({ name: profile.name, email: profile.email, college: profile.college })
    setProfileError('')
    setProfileModalOpen(true)
  }

  const closeProfileEditor = useCallback(() => {
    setProfileModalOpen(false)
    setProfileError('')
  }, [])

  function saveProfile(event) {
    event.preventDefault()
    setProfileError('')

    try {
      updateProfile(profileDraft)
      setProfileModalOpen(false)
    } catch (error) {
      console.error('LearnSphere could not save the edited profile.', error)
      setProfileError(error instanceof Error ? error.message : 'Your profile could not be saved. Please try again.')
    }
  }

  if (isLoading) return <DashboardSkeleton />

  return (
    <div className="space-y-6 pb-8">
      <Card as="section" className="relative flex flex-col gap-5 overflow-hidden p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-accent-100/70 blur-3xl dark:bg-accent-900/30" />
        <div className="relative flex min-w-0 items-center gap-4">
          <Avatar src={profile.photo} name={profile.name} size="lg" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-accent-700 dark:text-accent-300">YOUR LEARNING SPACE</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl">
              Welcome back, {profile.name}.
            </h2>
            <p className="mt-1 truncate text-sm text-muted">{profile.college} · {profile.batch}</p>
            <p className="mt-3 text-sm leading-6 text-muted">Every small lesson adds up. Keep showing up for the future you’re building.</p>
          </div>
        </div>
        <div className="relative flex shrink-0 flex-wrap items-center gap-3 sm:justify-end">
          <Badge tone="neutral"><Flame size={13} className="mr-1 text-orange-500" /> {profile.learningStreak}-day streak</Badge>
          <Link to="/my-learning" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
            Continue learning <ArrowRight size={15} />
          </Link>
        </div>
      </Card>

      <section aria-label="Learning statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BookOpenCheck} label="Courses enrolled" value={enrolledCourses.length} note="Your learning paths" />
        <StatCard icon={Timer} label="Hours learned" value={profile.totalHours} unit="h" decimalPlaces={1} note="Time invested in yourself" />
        <StatCard icon={Trophy} label="Certificates" value={profile.certificates} note="Milestones you’ve earned" />
        <StatCard icon={Flame} label="Current streak" value={profile.learningStreak} unit=" days" note={`Your best is ${profile.bestStreak} days`} />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.8fr)]">
        <div>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-content">Continue learning</h2>
              <p className="mt-1 text-sm text-muted">Your next lesson is ready when you are.</p>
            </div>
            <Link to="/my-learning" className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-accent-600 transition hover:text-accent-700">
              View all courses <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {enrolledCourses.map((course) => {
              const completedLessons = new Set(getCompletedLessons(course.id))
              const nextLesson = course.lessons.find((lesson) => !completedLessons.has(lesson.title))?.title
                ?? 'Course complete — revisit any lesson'

              return (
                <LearningCard
                  key={course.id}
                  course={course}
                  progress={getCourseProgress(course)}
                  nextLesson={nextLesson}
                />
              )
            })}
          </div>
        </div>

        <Card className="h-fit p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-content">Your profile</h2>
              <p className="mt-1 text-xs text-muted">A few details about your learning journey.</p>
            </div>
            <button type="button" onClick={openProfileEditor} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-semibold text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              <Pencil size={13} /> Edit profile
            </button>
          </div>
          <div className="mt-5 flex items-center gap-3 border-b border-line pb-4">
            <Avatar src={profile.photo} name={profile.name} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-content">{profile.name}</p>
              <p className="truncate text-xs text-muted">{profile.email}</p>
            </div>
          </div>
          <dl className="mt-4 space-y-4">
            <div className="flex items-start gap-3">
              <GraduationCap size={16} className="mt-0.5 shrink-0 text-faint" />
              <div className="min-w-0">
                <dt className="text-[11px] text-faint">College</dt>
                <dd className="mt-0.5 text-xs font-medium leading-5 text-content">{profile.college}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UserRound size={16} className="mt-0.5 shrink-0 text-faint" />
              <div>
                <dt className="text-[11px] text-faint">Batch</dt>
                <dd className="mt-0.5 text-xs font-medium text-content">{profile.batch}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarDays size={16} className="mt-0.5 shrink-0 text-faint" />
              <div>
                <dt className="text-[11px] text-faint">Learning since</dt>
                <dd className="mt-0.5 text-xs font-medium text-content">{enrolledOn(profile.enrolledDate)}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-faint" />
              <div className="min-w-0">
                <dt className="text-[11px] text-faint">Contact</dt>
                <dd className="mt-0.5 truncate text-xs font-medium text-content">{profile.email}</dd>
              </div>
            </div>
          </dl>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-content">Recent activity</h2>
              <p className="mt-1 text-xs text-muted">A timeline of the work you’ve put in.</p>
            </div>
            <Badge tone="accent"><GraduationCap size={13} className="mr-1" /> {recentActivity.length} updates</Badge>
          </div>
          <div className="relative space-y-1">
            <div aria-hidden="true" className="absolute bottom-4 left-4 top-4 w-px bg-line" />
            {recentActivity.map((activity) => (
              <Link key={activity.id} to={`/courses/${activity.courseId}`} className="group relative flex items-start gap-3 rounded-xl px-1 py-3 transition hover:bg-soft/70">
                <span className="relative z-10 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-accent-600 dark:text-accent-300">
                  {activity.type === 'certificate' ? <Medal size={15} /> : activity.type === 'quiz' ? <Trophy size={15} /> : <BookOpenCheck size={15} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold leading-5 text-content group-hover:text-accent-600">{activity.title}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted">{activity.detail}</span>
                </span>
                <time dateTime={activity.date} className="shrink-0 pt-1 text-[11px] text-faint">{activity.when}</time>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-content">Upcoming deadlines</h2>
              <p className="mt-1 text-xs text-muted">A little structure for your next steps.</p>
            </div>
            <span className="flex size-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
              <CalendarDays size={17} />
            </span>
          </div>
          <div className="space-y-2">
            {filteredDeadlines.length > 0 ? filteredDeadlines.map((deadline) => {
              const course = courses.find((item) => item.id === deadline.courseId)
              const dueLabel = deadline.dueInDays === 1 ? 'Due tomorrow' : `Due in ${deadline.dueInDays} days`

              return (
                <Link key={deadline.id} to={`/courses/${deadline.courseId}`} className="flex items-start gap-3 rounded-xl border border-line p-3 transition hover:-translate-y-0.5 hover:bg-soft/70">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-300">
                    <Clock3 size={15} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold leading-5 text-content">{deadline.title}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted">{course?.title} · {deadline.kind}</span>
                    <span className="mt-2 block text-[11px] font-medium text-accent-600">{dueLabel} · {formatDueDate(deadline.dueInDays)}</span>
                  </span>
                  <ArrowRight size={14} className="mt-1 shrink-0 text-faint" />
                </Link>
              )
            }) : (
              <div className="rounded-xl border border-dashed border-line px-4 py-8 text-center">
                <CheckCircle2 size={20} className="mx-auto text-accent-500" />
                <p className="mt-2 text-sm font-semibold text-content">You’re all caught up</p>
                <p className="mt-1 text-xs text-muted">Your next course milestone will show up here.</p>
              </div>
            )}
          </div>
        </Card>
      </section>

      <section aria-labelledby="learning-analytics-title">
        <Card className="p-5 sm:p-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">Your progress</p>
              <h2 id="learning-analytics-title" className="mt-1 font-display text-lg font-bold text-content">Learning analytics</h2>
              <p className="mt-1 text-xs text-muted">A closer look at your study habits and growing skills.</p>
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-muted">
              <span>Date range</span>
              <select
                aria-label="Analytics date range"
                value={analyticsRange}
                onChange={(event) => setAnalyticsRange(event.target.value)}
                className="min-h-11 rounded-xl border border-line bg-surface px-3 text-sm text-content outline-none transition hover:border-accent-300 focus-visible:ring-2 focus-visible:ring-accent-500/30"
              >
                {analyticsRanges.map((range) => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </label>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={analyticsRange}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
              className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2"
            >
              <AnalyticsPanel
                title="Study hours"
                insight={studyInsight}
                className="xl:col-span-2"
              >
                <ChartEntrance className="mt-3 h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={studyChartData} margin={{ top: 16, right: 14, left: 2, bottom: 4 }}>
                      <defs>
                        <linearGradient id="analyticsStudyFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor={chartColors.accent} stopOpacity={0.42} />
                          <stop offset="75%" stopColor={chartColors.accent} stopOpacity={0.14} />
                          <stop offset="100%" stopColor={chartColors.accent} stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={chartColors.grid} strokeDasharray="3 4" />
                      <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: chartColors.text, fontSize: 11, fontWeight: 500 }} tickMargin={10} />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: chartColors.text, fontSize: 11, fontWeight: 500 }}
                        tickFormatter={(value) => `${value}h`}
                        domain={[0, 'dataMax + 1']}
                        width={42}
                      />
                      <Tooltip
                        content={<AnalyticsTooltip valueFormatter={(value) => `${Number(value).toFixed(1)} hours`} />}
                        cursor={{ stroke: chartColors.grid, strokeDasharray: '3 3' }}
                      />
                      <Area
                        type="monotone"
                        name="Study hours"
                        dataKey="hours"
                        stroke={chartColors.accent}
                        strokeWidth={3.5}
                        fill="url(#analyticsStudyFill)"
                        dot={{ r: 3, fill: chartColors.accent, stroke: 'var(--ls-surface)', strokeWidth: 2 }}
                        activeDot={{ r: 6, fill: chartColors.active, stroke: 'var(--ls-surface)', strokeWidth: 3 }}
                        isAnimationActive={!prefersReducedMotion}
                        animationBegin={100}
                        animationDuration={1100}
                        animationEasing="ease-out"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartEntrance>
                <ChartLegend color={chartColors.accent} label="Study hours" />
              </AnalyticsPanel>

              <AnalyticsPanel
                title="Quiz scores by course"
                insight={`Your average is ${quizAverage}%, with ${bestQuiz.courseTitle} currently your strongest result at ${bestQuiz.percentage}%.`}
              >
                <ChartEntrance className="mt-3 h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={quizChartData} margin={{ top: 12, right: 8, left: 4, bottom: 28 }}>
                      <defs>
                        <linearGradient id="analyticsQuizFill" x1="0" x2="0" y1="1" y2="0">
                          <stop offset="0%" stopColor={chartColors.accent} stopOpacity={0.68} />
                          <stop offset="100%" stopColor={chartColors.active} stopOpacity={1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={chartColors.grid} strokeDasharray="3 4" />
                      <XAxis
                        dataKey="shortName"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: chartColors.text, fontSize: 10, fontWeight: 500 }}
                        angle={-15}
                        textAnchor="end"
                        interval={0}
                        height={54}
                      />
                      <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: chartColors.text, fontSize: 11, fontWeight: 500 }} tickFormatter={(value) => `${value}%`} width={42} />
                      <Tooltip
                        content={<AnalyticsTooltip valueFormatter={(value, datum) => `${datum.score}/${datum.outOf} correct · ${value}%`} />}
                        cursor={{ fill: chartColors.accent, fillOpacity: 0.08 }}
                      />
                      <Bar
                        name="Quiz score"
                        dataKey="percentage"
                        fill="url(#analyticsQuizFill)"
                        radius={[8, 8, 2, 2]}
                        maxBarSize={44}
                        activeBar={{ fill: chartColors.active, stroke: chartColors.active, strokeWidth: 1 }}
                        isAnimationActive={!prefersReducedMotion}
                        animationBegin={120}
                        animationDuration={1000}
                        animationEasing="ease-out"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartEntrance>
                <ChartLegend color={chartColors.accent} label="Quiz score" />
              </AnalyticsPanel>

              <AnalyticsPanel
                title="Time by category"
                insight={`${topCategory.category} is your most-studied category, with about ${topCategory.hours} hours in this period.`}
              >
                <ChartEntrance className="relative mt-2 h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={timeCategoryData}
                        dataKey="hours"
                        nameKey="category"
                        innerRadius="55%"
                        outerRadius="76%"
                        paddingAngle={2}
                        stroke="none"
                        activeShape={(shape) => (
                          <Sector
                            {...shape}
                            outerRadius={shape.outerRadius + 7}
                            stroke={theme === 'dark' ? '#212126' : '#ffffff'}
                            strokeWidth={2}
                          />
                        )}
                        isAnimationActive={!prefersReducedMotion}
                        animationBegin={100}
                        animationDuration={1000}
                        animationEasing="ease-out"
                      >
                        {timeCategoryData.map((item, index) => (
                          <Cell key={item.category} fill={categoryColors[theme][index]} stroke={theme === 'dark' ? '#212126' : '#ffffff'} strokeWidth={1} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={<AnalyticsTooltip valueFormatter={(value) => `${Number(value).toFixed(1)} hours`} />}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold tabular-nums text-content">{studyHoursTotal.toFixed(1)}</span>
                    <span className="text-[11px] text-muted">hours</span>
                  </div>
                </ChartEntrance>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
                  {timeCategoryData.map((item, index) => (
                    <div key={item.category} className="flex min-w-0 items-center gap-2 text-[11px] text-muted">
                      <span className="size-2.5 shrink-0 rounded-full ring-2 ring-surface" style={{ backgroundColor: categoryColors[theme][index] }} />
                      <span className="truncate">{item.category}</span>
                    </div>
                  ))}
                </div>
              </AnalyticsPanel>

              <AnalyticsPanel
                title="Skill levels"
                insight={`${strongestSkill.name} is currently your strongest skill at ${strongestSkill.score}%.`}
              >
                <ChartEntrance className="mt-2 h-[270px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={skillLevels} outerRadius="68%">
                      <defs>
                        <linearGradient id="analyticsSkillFill" x1="0" x2="1" y1="0" y2="1">
                          <stop offset="0%" stopColor={chartColors.accent} stopOpacity={0.44} />
                          <stop offset="100%" stopColor={chartColors.active} stopOpacity={0.18} />
                        </linearGradient>
                      </defs>
                      <PolarGrid stroke={chartColors.grid} strokeDasharray="3 3" />
                      <PolarAngleAxis dataKey="name" tick={{ fill: chartColors.text, fontSize: 10, fontWeight: 500 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="Confidence"
                        dataKey="score"
                        stroke={chartColors.accent}
                        strokeWidth={3}
                        fill="url(#analyticsSkillFill)"
                        fillOpacity={1}
                        dot={{ r: 3, fill: chartColors.accent, stroke: theme === 'dark' ? '#212126' : '#ffffff', strokeWidth: 2 }}
                        activeDot={{ r: 6, fill: chartColors.active, stroke: theme === 'dark' ? '#212126' : '#ffffff', strokeWidth: 3 }}
                        isAnimationActive={!prefersReducedMotion}
                        animationBegin={100}
                        animationDuration={1050}
                        animationEasing="ease-out"
                      />
                      <Tooltip
                        content={<AnalyticsTooltip valueFormatter={(value) => `${value}% confidence`} />}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </ChartEntrance>
                <ChartLegend color={chartColors.accent} label="Skill confidence" />
              </AnalyticsPanel>

              <AnalyticsPanel
                title="Daily learning streak"
                insight={`You studied on ${activeDays} of the last ${rangeDetails.days} days, for an estimated ${activityHours.toFixed(1)} hours. The grid shows your full year.`}
                className="xl:col-span-2"
              >
                <ContributionHeatmap days={activityHeatmap} colors={heatmapColors} />
              </AnalyticsPanel>
            </motion.div>
          </AnimatePresence>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-bold text-content">Your weekly goal</h2>
              <p className="mt-1 text-xs text-muted">{dashboardStats.weeklyLearningHours} of {dashboardStats.weeklyGoalHours} hours so far</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300"><Target size={19} /></span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-soft">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${weeklyGoalProgress}%` }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
              className="h-full rounded-full bg-accent-500"
            />
          </div>
          <p className="mt-2 text-xs text-muted">{weeklyGoalProgress}% of the way there · {(dashboardStats.weeklyGoalHours - dashboardStats.weeklyLearningHours).toFixed(1)} hours to go</p>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-bold text-content">Recent quiz scores</h2>
              <p className="mt-1 text-xs text-muted">A quick look at what’s sticking.</p>
            </div>
            <TrendingUp size={17} className="text-accent-600" />
          </div>
          <div className="flex flex-wrap gap-2">
            {quizScores.slice(0, 3).map((quiz) => (
              <span key={quiz.id} className="rounded-lg bg-soft px-2.5 py-1.5 text-[11px] text-muted">
                {quiz.title}: <strong className="text-content">{quiz.score}/{quiz.outOf}</strong>
              </span>
            ))}
          </div>
        </Card>
      </section>

      <Modal
        open={profileModalOpen}
        onClose={closeProfileEditor}
        title="Edit your profile"
        description="Keep the details on your learning profile up to date."
      >
        <form onSubmit={saveProfile} className="space-y-4">
          <label className="block text-sm font-medium text-content" htmlFor="profile-name">
            Name
            <input
              id="profile-name"
              required
              value={profileDraft.name}
              onChange={(event) => setProfileDraft((draft) => ({ ...draft, name: event.target.value }))}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-content outline-none transition placeholder:text-faint focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20"
            />
          </label>
          <label className="block text-sm font-medium text-content" htmlFor="profile-email">
            Email
            <input
              id="profile-email"
              type="email"
              required
              value={profileDraft.email}
              onChange={(event) => setProfileDraft((draft) => ({ ...draft, email: event.target.value }))}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-content outline-none transition placeholder:text-faint focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20"
            />
          </label>
          <label className="block text-sm font-medium text-content" htmlFor="profile-college">
            College
            <input
              id="profile-college"
              required
              value={profileDraft.college}
              onChange={(event) => setProfileDraft((draft) => ({ ...draft, college: event.target.value }))}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-content outline-none transition placeholder:text-faint focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20"
            />
          </label>
          {profileError && <p role="alert" className="text-sm font-medium text-red-600">{profileError}</p>}
          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <button type="button" onClick={closeProfileEditor} className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-content transition hover:bg-soft">
              Cancel
            </button>
            <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition hover:bg-accent-700">
              <CheckCircle2 size={15} /> Save changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
