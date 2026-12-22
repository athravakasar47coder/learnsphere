import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  LockKeyhole,
  Play,
  RotateCcw,
  Star,
  Trophy,
  Video,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import ImageWithFallback from '../components/ui/ImageWithFallback.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import { Tab, TabPanel, Tabs, TabsList } from '../components/ui/Tabs.jsx'
import { getCourseQuiz, getCourseReference, getCourseRequirements } from '../data/courseDetails.js'
import { courses, getCourseById } from '../data/courses.js'
import { testimonials } from '../data/testimonials.js'
import { useCourseQuizResults } from '../hooks/useCourseQuizResults.js'
import { useLearningProgress } from '../hooks/useLearningProgress.js'
import { downloadCoursePdf } from '../utils/downloadCoursePdf.js'

function CourseQuiz({ course, questions, result, onSaveResult }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const question = questions[questionIndex]
  const answerIsCorrect = selectedOption === question?.correctIndex
  const score = answers.filter(Boolean).length
  const previousDate = result
    ? new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(result.completedAt))
    : null

  function chooseAnswer(optionIndex) {
    if (selectedOption !== null) return
    const isCorrect = optionIndex === question.correctIndex
    setSelectedOption(optionIndex)
    setAnswers((current) => {
      const next = [...current]
      next[questionIndex] = isCorrect
      return next
    })
  }

  function advanceQuestion() {
    if (questionIndex === questions.length - 1) {
      onSaveResult(score)
      setFinished(true)
      return
    }

    setQuestionIndex((current) => current + 1)
    setSelectedOption(null)
  }

  function restartQuiz() {
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswers([])
    setFinished(false)
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
          <CircleHelp size={19} />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">Quick knowledge check</p>
          <h3 className="mt-1 font-display text-lg font-bold text-content">Put it into practice</h3>
          <p className="mt-1 text-sm leading-6 text-muted">Five short questions to help the main ideas stick.</p>
        </div>
      </div>

      {result && !finished && (
        <p className="mt-4 rounded-xl bg-soft px-3 py-2 text-xs text-muted">
          Your last result: <strong className="text-content">{result.score}/{result.total}</strong>
          {previousDate && ` · ${previousDate}`}
        </p>
      )}

      {finished ? (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          aria-live="polite"
          className="mt-5 rounded-2xl border border-accent-200 bg-accent-50/70 p-5 text-center dark:border-accent-800 dark:bg-accent-900/20"
        >
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-surface text-accent-600 shadow-sm dark:text-accent-300">
            <Trophy size={22} />
          </span>
          <motion.p
            initial={{ scale: 0.75 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 16 }}
            className="mt-3 font-display text-3xl font-extrabold tabular-nums text-content"
          >
            {score}<span className="text-lg font-semibold text-muted"> / {questions.length}</span>
          </motion.p>
          <p className="mt-1 text-sm font-semibold text-content">
            {score === questions.length ? 'Excellent work!' : score >= 3 ? 'You’re building a solid foundation.' : 'A quick review will help it click.'}
          </p>
          <p className="mt-1 text-xs text-muted">Your result is saved in this browser.</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={restartQuiz}>
            <RotateCcw size={14} /> Try again
          </Button>
        </motion.div>
      ) : (
        <div className="mt-5">
          <ProgressBar value={questionIndex + (selectedOption !== null ? 1 : 0)} max={questions.length} label={`Question ${questionIndex + 1} of ${questions.length}`} showValue />
          <p className="mt-5 font-semibold leading-6 text-content">{question.question}</p>
          <div className="mt-3 grid gap-2">
            {question.options.map((option, optionIndex) => {
              const isSelected = selectedOption === optionIndex
              const isCorrectOption = selectedOption !== null && question.correctIndex === optionIndex
              const isWrongSelection = isSelected && !answerIsCorrect
              const feedbackStyle = isCorrectOption
                ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
                : isWrongSelection
                  ? 'border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-900/20 dark:text-rose-200'
                  : 'border-line bg-surface text-content hover:border-accent-300 hover:bg-soft/60'

              return (
                <button
                  type="button"
                  key={option}
                  aria-pressed={isSelected}
                  disabled={selectedOption !== null}
                  onClick={() => chooseAnswer(optionIndex)}
                  className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 disabled:cursor-default ${feedbackStyle}`}
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-current/20 text-[11px] font-bold">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  {option}
                  {isCorrectOption && <Check size={16} className="ml-auto shrink-0" />}
                </button>
              )
            })}
          </div>
          {selectedOption !== null && (
            <div aria-live="polite" className={`mt-3 rounded-xl px-3 py-2.5 text-xs leading-5 ${answerIsCorrect ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200' : 'bg-rose-50 text-rose-800 dark:bg-rose-900/20 dark:text-rose-200'}`}>
              <strong>{answerIsCorrect ? 'That’s right. ' : `Not quite — the answer is “${question.options[question.correctIndex]}”. `}</strong>
              {question.explanation}
            </div>
          )}
          {selectedOption !== null && (
            <div className="mt-4 flex justify-end">
              <Button size="sm" onClick={advanceQuestion}>
                {questionIndex === questions.length - 1 ? 'See my score' : 'Next question'} <ArrowRight size={14} />
              </Button>
            </div>
          )}
        </div>
      )}
      <p className="mt-4 text-[11px] text-faint">{course.category} · Results stay on this device.</p>
    </Card>
  )
}

function CourseResources({ course }) {
  const reference = getCourseReference(course.category)
  const lessons = course.lessons.map((lesson, index) => `${index + 1}. ${lesson.title} (${lesson.duration})`)
  const guideLines = [
    course.description,
    '',
    'Course outline',
    ...lessons,
    '',
    'Study at a comfortable pace. Mark lessons complete as you work through them.',
  ]
  const cheatSheetLines = [
    `${course.category} · ${course.level}`,
    'Quick reference',
    ...course.lessons.slice(0, 5).map((lesson, index) => `${index + 1}. Focus: ${lesson.title}`),
    '',
    'Tip: explain each idea in your own words, then try it in a small example.',
  ]
  const resources = [
    {
      title: 'Course study guide',
      description: 'A printable outline with every lesson and a short course summary.',
      type: 'PDF',
      icon: FileText,
      filename: `${course.id}-study-guide.pdf`,
      content: guideLines,
    },
    {
      title: 'Quick reference cheat sheet',
      description: `A one-page set of prompts for your ${course.category.toLowerCase()} practice.`,
      type: 'Cheat sheet · PDF',
      icon: BookOpen,
      filename: `${course.id}-cheat-sheet.pdf`,
      content: cheatSheetLines,
    },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-bold text-content">Resources for your course</h3>
        <p className="mt-1 text-sm text-muted">Take the lesson notes with you or keep a reference open while you practice.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {resources.map((resource) => {
          const Icon = resource.icon

          return (
            <Card key={resource.title} className="flex items-start gap-3 p-4 sm:p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-content">{resource.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{resource.description}</p>
                <p className="mt-2 text-[11px] font-medium text-faint">{resource.type} · made for this course</p>
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-3"
                  onClick={() => downloadCoursePdf(`${course.title} — ${resource.title}`, resource.content, resource.filename)}
                >
                  <Download size={14} /> Download PDF
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
      <a
        href={reference.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:bg-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-soft text-muted"><ExternalLink size={17} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-content">Explore an official reference</span>
          <span className="mt-0.5 block truncate text-xs text-muted">{reference.label}</span>
        </span>
        <ExternalLink size={15} className="shrink-0 text-faint" />
      </a>
      <p className="text-xs text-faint">External references open in a new tab. Your course progress remains saved here.</p>
    </div>
  )
}

function CourseReviews({ course, reviews }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-soft/50 p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-bold text-content">Learner reviews</h3>
          <p className="mt-1 text-sm text-muted">Notes from people who have spent time with this course.</p>
        </div>
        <div className="sm:ml-auto sm:text-right">
          <p className="flex items-center gap-1 font-display text-2xl font-bold text-content sm:justify-end">
            {course.rating.toFixed(1)} <Star size={18} className="fill-amber-400 text-amber-400" />
          </p>
          <p className="mt-0.5 text-xs text-muted">average learner rating</p>
        </div>
      </div>
      <div className="grid gap-3">
        {reviews.map((review) => (
          <Card key={review.id} className="p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Avatar src={review.photo} name={review.name} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-content">{review.name}</p>
                    <p className="text-xs text-muted">{review.role} · {review.college}</p>
                  </div>
                  <span aria-label={`${review.rating} out of 5 stars`} className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} size={13} className={index < review.rating ? 'fill-amber-400' : 'text-line-strong'} />
                    ))}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">“{review.quote}”</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function CoursePage() {
  const { courseId } = useParams()
  const course = getCourseById(courseId)
  const { enrolledCourseIds, enroll, getCompletedLessons, getCourseProgress, toggleLesson } = useLearningProgress()
  const { result: quizResult, saveResult } = useCourseQuizResults(course?.id ?? '')
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0)
  const [expandedModules, setExpandedModules] = useState([0])
  const [previewPlaying, setPreviewPlaying] = useState(false)
  const lessonGroups = useMemo(() => {
    if (!course) return []
    const groupSize = 3
    return Array.from({ length: Math.ceil(course.lessons.length / groupSize) }, (_, index) => ({
      index,
      lessons: course.lessons.slice(index * groupSize, (index + 1) * groupSize),
    }))
  }, [course])

  if (!course) {
    return (
      <Card className="px-6 py-16 text-center">
        <BookOpen size={30} className="mx-auto text-faint" />
        <h2 className="mt-4 font-display text-xl font-bold text-content">We couldn’t find that course</h2>
        <p className="mt-1 text-sm text-muted">It may have moved. Browse the catalog to find another path.</p>
        <Link to="/courses" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-700 dark:text-accent-300">
          <ArrowLeft size={16} /> Browse courses
        </Link>
      </Card>
    )
  }

  const enrolled = enrolledCourseIds.has(course.id)
  const completedLessons = getCompletedLessons(course.id)
  const progress = getCourseProgress(course)
  const currentLesson = course.lessons[selectedLessonIndex]
  const reviews = testimonials.filter((review) => review.course === course.title)
  const relatedCourses = courses
    .filter((item) => item.id !== course.id && item.category === course.category)
    .concat(courses.filter((item) => item.id !== course.id && item.category !== course.category))
    .slice(0, 3)
  const outcomes = course.lessons.slice(0, 4)
  const requirements = getCourseRequirements(course)
  const quiz = getCourseQuiz(course.category)
  const nextLesson = course.lessons.find((lesson) => !completedLessons.includes(lesson.title))
  const studentCount = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(course.studentCount)

  function toggleModule(moduleIndex) {
    setExpandedModules((current) => current.includes(moduleIndex)
      ? current.filter((index) => index !== moduleIndex)
      : [...current, moduleIndex])
  }

  function selectLesson(lessonIndex) {
    setSelectedLessonIndex(lessonIndex)
    setPreviewPlaying(false)
    setActiveTab('curriculum')
  }

  function toggleLessonCompletion() {
    if (!enrolled) {
      enroll(course.id)
      return
    }
    toggleLesson(course.id, currentLesson.title)
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-6"
    >
      <Link to={enrolled ? '/my-learning' : '/courses'} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition hover:text-content">
        <ArrowLeft size={16} /> {enrolled ? 'Back to my learning' : 'Browse courses'}
      </Link>

      <section className="relative isolate overflow-hidden rounded-3xl border border-line bg-slate-950 text-white shadow-card">
        <ImageWithFallback
          src={course.thumbnail}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover opacity-30"
          fallbackClassName={`bg-gradient-to-br ${course.accent}`}
          loading="eager"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/55" />
        <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(250px,0.7fr)] lg:items-end lg:p-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border border-white/20 bg-white/10 text-white hover:translate-y-0">{course.category}</Badge>
              <Badge className="border border-white/20 bg-white/10 text-white hover:translate-y-0">{course.level}</Badge>
              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-800">{course.price}</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{course.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{course.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <div className="flex items-center gap-2.5">
                <Avatar src={course.instructorPhoto} name={course.instructor} size="md" className="ring-2 ring-white/30" />
                <span>
                  <span className="block text-sm font-semibold text-white">{course.instructor}</span>
                  <span className="block text-xs text-white/65">{course.instructorRole}</span>
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Star size={15} className="fill-amber-300 text-amber-300" /> {course.rating.toFixed(1)}
                <span className="text-xs font-normal text-white/65">({studentCount} learners)</span>
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white/75"><Clock3 size={15} /> {course.duration}</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-white">{enrolled ? 'Your course progress' : 'A clear path, at your pace'}</span>
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-white"><Video size={17} /></span>
            </div>
            {enrolled ? (
              <>
                <div className="mt-4">
                  <ProgressBar value={progress} label="Course progress" showValue />
                </div>
                <p className="mt-3 text-xs leading-5 text-white/70">
                  {progress === 100 ? 'You have completed every lesson. Revisit any time.' : nextLesson ? `Next up: ${nextLesson.title}` : 'Your next lesson is ready.'}
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 text-xs leading-5 text-white/70">{course.lessons.length} bite-sized lessons · {course.duration} total</p>
                <Button className="mt-4 w-full" onClick={() => enroll(course.id)}>
                  Enroll in this course <ArrowRight size={16} />
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList label="Course sections" className="w-full flex-nowrap overflow-x-auto sm:w-auto">
              <Tab value="overview">Overview</Tab>
              <Tab value="curriculum">Curriculum</Tab>
              <Tab value="resources">Resources</Tab>
              <Tab value="reviews">Reviews</Tab>
            </TabsList>

            <TabPanel value="overview" className="!mt-4 !rounded-none !border-0 !bg-transparent !p-0 !shadow-none">
              <div className="space-y-5">
                <Card className="p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300"><BookOpen size={18} /></span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-content">A little about this course</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{course.description}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4 text-xs text-muted">
                    <span className="rounded-lg bg-soft px-2.5 py-1.5">{course.lessons.length} lessons</span>
                    <span className="rounded-lg bg-soft px-2.5 py-1.5">{course.duration} of learning</span>
                    <span className="rounded-lg bg-soft px-2.5 py-1.5">{course.level}</span>
                  </div>
                </Card>

                <Card className="p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-content">What you’ll work through</h3>
                  <p className="mt-1 text-sm text-muted">A few of the ideas you’ll explore as you move through the course.</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {outcomes.map((lesson) => (
                      <li key={lesson.title} className="flex items-start gap-2.5 text-sm leading-5 text-content">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-600 dark:text-accent-300" />
                        {lesson.title}
                      </li>
                    ))}
                  </ul>
                  <Button variant="secondary" size="sm" className="mt-5" onClick={() => setActiveTab('curriculum')}>
                    Browse the curriculum <ArrowRight size={14} />
                  </Button>
                </Card>

                <CourseQuiz course={course} questions={quiz} result={quizResult} onSaveResult={saveResult} />
              </div>
            </TabPanel>

            <TabPanel value="curriculum" className="!mt-4 !rounded-none !border-0 !bg-transparent !p-0 !shadow-none">
              <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <Card className="min-w-0 p-4 sm:p-5">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-content">Course curriculum</h3>
                      <p className="mt-1 text-xs text-muted">{course.lessons.length} lessons · {course.duration} total</p>
                    </div>
                    <Badge tone={enrolled ? 'accent' : 'neutral'}>{enrolled ? `${completedLessons.length}/${course.lessons.length} complete` : 'Preview'}</Badge>
                  </div>
                  <div className="space-y-2">
                    {lessonGroups.map((group) => {
                      const firstLessonIndex = group.index * 3
                      const isExpanded = expandedModules.includes(group.index)
                      const moduleTitle = group.index === 0
                        ? 'Start with the foundations'
                        : group.index === lessonGroups.length - 1
                          ? 'Bring it all together'
                          : 'Practice and build confidence'

                      return (
                        <section key={group.index} className="overflow-hidden rounded-xl border border-line">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleModule(group.index)}
                            className="flex min-h-12 w-full items-center gap-3 bg-soft/60 px-3 py-2.5 text-left transition hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-500"
                          >
                            {isExpanded ? <ChevronDown size={16} className="text-muted" /> : <ChevronRight size={16} className="text-muted" />}
                            <span className="min-w-0 flex-1">
                              <span className="block text-xs font-semibold text-content">Module {group.index + 1}: {moduleTitle}</span>
                              <span className="mt-0.5 block text-[11px] text-muted">{group.lessons.length} lessons</span>
                            </span>
                          </button>
                          {isExpanded && (
                            <div className="divide-y divide-line px-2">
                              {group.lessons.map((lesson, lessonOffset) => {
                                const lessonIndex = firstLessonIndex + lessonOffset
                                const isComplete = completedLessons.includes(lesson.title)
                                const isSelected = selectedLessonIndex === lessonIndex

                                return (
                                  <button
                                    type="button"
                                    key={lesson.title}
                                    aria-current={isSelected ? 'step' : undefined}
                                    onClick={() => selectLesson(lessonIndex)}
                                    className={`flex min-h-[58px] w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-500 ${
                                      isSelected ? 'bg-accent-50 dark:bg-accent-900/25' : 'hover:bg-soft/70'
                                    }`}
                                  >
                                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                                      isComplete
                                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/25 dark:text-emerald-300'
                                        : !enrolled
                                          ? 'bg-soft text-faint'
                                          : 'bg-accent-50 text-accent-600 dark:bg-accent-900/35 dark:text-accent-300'
                                    }`}>
                                      {isComplete ? <CheckCircle2 size={16} /> : !enrolled ? <LockKeyhole size={14} /> : <Play size={14} />}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block truncate text-xs font-semibold text-content">{lesson.title}</span>
                                      <span className="mt-1 flex items-center gap-1 text-[11px] text-muted"><Clock3 size={11} /> {lesson.duration}</span>
                                    </span>
                                    {isComplete && <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">Done</span>}
                                  </button>
                                )
                              })}
                            </div>
                          )}
                        </section>
                      )
                    })}
                  </div>
                  <div className="mt-4 border-t border-line pt-4">
                    <ProgressBar value={progress} label={enrolled ? 'Your progress' : 'Enroll to track progress'} showValue={enrolled} />
                    {!enrolled && <p className="mt-2 text-xs leading-5 text-muted">Lesson previews are open. Enroll to mark lessons complete and save your progress.</p>}
                  </div>
                </Card>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentLesson.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  >
                    <Card className="overflow-hidden">
                      <div className="relative aspect-video overflow-hidden bg-slate-950">
                        <ImageWithFallback
                          src={course.thumbnail}
                          alt=""
                          className="absolute inset-0 size-full object-cover opacity-60"
                          fallbackClassName={`bg-gradient-to-br ${course.accent}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-slate-950/10" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                          <button
                            type="button"
                            aria-label={previewPlaying ? 'Pause lesson preview' : 'Play lesson preview'}
                            aria-pressed={previewPlaying}
                            onClick={() => setPreviewPlaying((playing) => !playing)}
                            className="flex size-14 items-center justify-center rounded-full border border-white/50 bg-white/20 shadow-lg backdrop-blur transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                          >
                            {previewPlaying ? <span className="size-3 rounded-sm bg-white" /> : <Play size={22} className="ml-1 fill-white" />}
                          </button>
                          <p className="mt-3 text-xs font-semibold">{previewPlaying ? 'Preview playing' : 'Lesson preview'}</p>
                          <p className="mt-1 text-[10px] text-white/70">A visual placeholder · {currentLesson.duration}</p>
                        </div>
                        <div className="absolute inset-x-4 bottom-3 h-1 overflow-hidden rounded-full bg-white/30">
                          <motion.div
                            animate={{ width: previewPlaying ? '38%' : '0%' }}
                            transition={{ duration: prefersReducedMotion ? 0 : 2, ease: 'linear' }}
                            className="h-full rounded-full bg-white"
                          />
                        </div>
                      </div>
                      <div className="p-4 sm:p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">
                          Lesson {selectedLessonIndex + 1} · {currentLesson.duration}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold text-content">{currentLesson.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-muted">{course.description}</p>
                        <div className="mt-4 rounded-xl bg-soft/70 p-3.5">
                          <p className="text-xs font-semibold text-content">Lesson notes</p>
                          <p className="mt-1 text-xs leading-5 text-muted">
                            Keep this idea in mind as you learn: break {currentLesson.title.toLowerCase()} into a small example, try it yourself, and note what you would change next time.
                          </p>
                        </div>
                        {enrolled ? (
                          <Button
                            variant={completedLessons.includes(currentLesson.title) ? 'secondary' : 'primary'}
                            className="mt-4 w-full sm:w-auto"
                            onClick={toggleLessonCompletion}
                          >
                            {completedLessons.includes(currentLesson.title) ? <><Check size={16} /> Mark as incomplete</> : <>Mark as complete <CheckCircle2 size={16} /></>}
                          </Button>
                        ) : (
                          <Button className="mt-4 w-full sm:w-auto" onClick={toggleLessonCompletion}>
                            Enroll to unlock lessons <ArrowRight size={15} />
                          </Button>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TabPanel>

            <TabPanel value="resources" className="!mt-4 !rounded-none !border-0 !bg-transparent !p-0 !shadow-none">
              <CourseResources course={course} />
            </TabPanel>

            <TabPanel value="reviews" className="!mt-4 !rounded-none !border-0 !bg-transparent !p-0 !shadow-none">
              <CourseReviews course={course} reviews={reviews} />
            </TabPanel>
          </Tabs>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6">
          <Card className="p-5">
            <h3 className="font-display font-bold text-content">What you’ll learn</h3>
            <ul className="mt-4 space-y-3">
              {outcomes.map((lesson) => (
                <li key={lesson.title} className="flex items-start gap-2.5 text-xs leading-5 text-muted">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  {lesson.title}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-line pt-4">
              <h4 className="text-xs font-semibold text-content">Requirements</h4>
              <ul className="mt-3 space-y-2.5">
                {requirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-2 text-xs leading-5 text-muted">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent-500" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-content">Related courses</h3>
              <Link to="/courses" className="inline-flex min-h-11 items-center text-xs font-semibold text-accent-700 hover:underline dark:text-accent-300">See all</Link>
            </div>
            <div className="space-y-3">
              {relatedCourses.map((related) => (
                <Link key={related.id} to={`/courses/${related.id}`} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500">
                  <ImageWithFallback
                    src={related.thumbnail}
                    alt=""
                    className="size-12 shrink-0 rounded-lg object-cover"
                    fallbackClassName={`bg-gradient-to-br ${related.accent}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-content group-hover:text-accent-700 dark:group-hover:text-accent-300">{related.title}</span>
                    <span className="mt-1 block text-[11px] text-muted">{related.category} · {related.level}</span>
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent-600" />
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </section>
    </motion.div>
  )
}
