import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Play,
  Quote,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AuroraBackground from '../components/AuroraBackground.jsx'
import CourseCard from '../components/CourseCard.jsx'
import Card from '../components/ui/Card.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import ImageWithFallback from '../components/ui/ImageWithFallback.jsx'
import { courseCategories, courses } from '../data/courses.js'
import { homeCallToAction, howItWorksSteps, whyLearnSphereFeatures } from '../data/homeContent.js'
import { instructors } from '../data/instructors.js'
import { testimonials } from '../data/testimonials.js'
import { useTheme } from '../hooks/useTheme.js'

const HeroFigures = lazy(() => import('../components/HeroFigures.jsx'))
const featureIcons = { Compass, BookOpen, TrendingUp, Users }
const stepIcons = { Search, Play, CheckCircle2 }
const featuredCourses = courses.slice(0, 4)
const popularCategories = courseCategories.map((category) => ({
  name: category,
  courseCount: courses.filter((course) => course.category === category).length,
  course: courses.find((course) => course.category === category) ?? courses[0],
}))

function RevealSection({ children, className = '', id }) {
  const prefersReducedMotion = useReducedMotion()
  const variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.45,
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  }

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.section>
  )
}

function RevealItem({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: prefersReducedMotion ? 0 : 0.42, ease: 'easeOut' },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, description, link }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-600">{eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-content sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{description}</p>}
      </div>
      {link && (
        <Link to={link.to} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-muted transition hover:-translate-y-0.5 hover:text-accent-600">
          {link.label} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  )
}

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const formattedCount = useTransform(count, (current) => `${Math.round(current).toLocaleString()}${suffix}`)

  useEffect(() => {
    if (!isInView) return undefined
    if (prefersReducedMotion) {
      count.set(value)
      return undefined
    }

    const controls = animate(count, value, { duration: 1.5, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, isInView, prefersReducedMotion, value])

  return <motion.span ref={ref}>{formattedCount}</motion.span>
}

export default function HomePage() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const heroRef = useRef(null)
  const heroIsInView = useInView(heroRef, { amount: 0.04, margin: '200px 0px' })
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const { theme } = useTheme()
  const studentCount = courses.reduce((total, course) => total + course.studentCount, 0)
  const contentMinutes = courses.reduce((total, course) => {
    const duration = course.duration.match(/(?:(\d+)h)?\s*(?:(\d+)m)?/)
    return total + Number(duration?.[1] || 0) * 60 + Number(duration?.[2] || 0)
  }, 0)
  const stats = [
    { label: 'students', value: studentCount, suffix: '+' },
    { label: 'courses', value: courses.length },
    { label: 'instructors', value: instructors.length },
    { label: 'hours of content', value: Math.round(contentMinutes / 60), suffix: '+' },
  ]
  const currentTestimonial = testimonials[testimonialIndex]
  const callToActionCourse = courses.find((course) => course.id === homeCallToAction.courseId) ?? courses[0]

  function trackPointer(event) {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)))
    pointerY.set(Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2)))
  }

  function showPreviousTestimonial() {
    setTestimonialIndex((index) => (index - 1 + testimonials.length) % testimonials.length)
  }

  function showNextTestimonial() {
    setTestimonialIndex((index) => (index + 1) % testimonials.length)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-12 pb-8">
      <motion.section
        ref={heroRef}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onPointerMove={trackPointer}
        onPointerLeave={() => {
          pointerX.set(0)
          pointerY.set(0)
        }}
        className="relative isolate flex min-h-[620px] flex-col overflow-hidden rounded-[28px] border border-line bg-surface px-5 py-10 pb-16 shadow-card sm:min-h-[590px] sm:px-10 sm:py-12 sm:pb-16 lg:min-h-[570px] lg:px-14"
      >
        <AuroraBackground pointerX={pointerX} pointerY={pointerY} />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-surface/85 via-surface/52 to-surface/18 dark:from-canvas/82 dark:via-canvas/48 dark:to-canvas/30" />
        {heroIsInView && !prefersReducedMotion && (
          <Suspense fallback={null}>
            <HeroFigures dark={theme === 'dark'} eventSource={heroRef} />
          </Suspense>
        )}
        <div className="relative z-10 flex flex-1 flex-col justify-center">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold text-accent-700 dark:bg-accent-900/45 dark:text-accent-200">
              <Sparkles size={14} /> A little room to grow
            </span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-content sm:text-5xl lg:text-6xl">
              Learn without <span className="text-accent-600 dark:text-accent-400">limits</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Build practical skills, follow your curiosity, and make progress at a pace that feels right for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/my-learning" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                Start Learning <ArrowRight size={16} />
              </Link>
              <Link to="/courses" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface/85 px-5 text-sm font-semibold text-content transition hover:-translate-y-0.5 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                Explore Courses
              </Link>
            </div>
          </div>
          <dl className="mt-9 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line/80 pt-5 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs text-muted sm:text-sm">{stat.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold tabular-nums text-content sm:text-2xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <a href="#featured-courses" className="absolute bottom-4 left-1/2 z-10 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted transition hover:text-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
          Scroll to discover <ArrowDown size={14} className="animate-bounce" />
        </a>
      </motion.section>

      <RevealSection id="featured-courses">
        <RevealItem>
          <SectionHeading
            eyebrow="A good place to begin"
            title="Featured courses"
            description="Practical, instructor-led paths made for curious people at every stage."
            link={{ to: '/courses', label: 'Browse all courses' }}
          />
        </RevealItem>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredCourses.map((course) => (
            <RevealItem key={course.id} className="h-full">
              <CourseCard course={course} />
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <RevealItem>
          <SectionHeading
            eyebrow="Why LearnSphere"
            title="A calmer way to make real progress."
            description="Good learning should feel clear, encouraging, and easy to return to."
          />
        </RevealItem>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {whyLearnSphereFeatures.map((feature) => {
            const Icon = featureIcons[feature.icon]
            const course = courses.find((item) => item.id === feature.courseId) ?? courses[0]

            return (
              <RevealItem key={feature.title} className="h-full">
                <Card className="group h-full overflow-hidden p-0">
                  <ImageWithFallback
                    src={course.thumbnail}
                    alt=""
                    className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackClassName={`bg-gradient-to-br ${course.accent}`}
                    loading="lazy"
                  />
                  <div className="p-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
                      <Icon size={19} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold text-content">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{feature.description}</p>
                  </div>
                </Card>
              </RevealItem>
            )
          })}
        </div>
      </RevealSection>

      <RevealSection>
        <RevealItem>
          <SectionHeading
            eyebrow="How it works"
            title="Three small steps. A lot of room to grow."
            description="No complicated setup or perfect schedule needed—just curiosity and a place to begin."
          />
        </RevealItem>
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
          <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-5 hidden h-px bg-line md:block" />
          {howItWorksSteps.map((step, index) => {
            const Icon = stepIcons[step.icon]
            const course = courses.find((item) => item.id === step.courseId) ?? courses[0]

            return (
              <RevealItem key={step.title} className="relative">
                <div className="mb-3 flex items-center gap-3">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-accent-200 bg-surface font-display text-sm font-bold text-accent-700 shadow-sm dark:text-accent-300">
                    0{index + 1}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300">
                    <Icon size={17} />
                  </span>
                </div>
                <Card className="group h-full overflow-hidden p-0">
                  <ImageWithFallback
                    src={course.thumbnail}
                    alt=""
                    className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackClassName={`bg-gradient-to-br ${course.accent}`}
                    loading="lazy"
                  />
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold text-content">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
                  </div>
                </Card>
              </RevealItem>
            )
          })}
        </div>
      </RevealSection>

      <RevealSection>
        <RevealItem>
          <SectionHeading
            eyebrow="Find your next topic"
            title="Popular categories"
            description="Follow a familiar interest or explore something completely new."
          />
        </RevealItem>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {popularCategories.map(({ name, courseCount, course }) => (
            <RevealItem key={name}>
              <Link to={`/courses?query=${encodeURIComponent(name)}`} className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                <Card className="group relative h-36 overflow-hidden p-0 sm:h-44">
                  <ImageWithFallback
                    src={course.thumbnail}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackClassName={`bg-gradient-to-br ${course.accent}`}
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.accent} opacity-80 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-70`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 text-white sm:inset-x-4 sm:bottom-4">
                    <h3 className="font-display text-sm font-semibold sm:text-base">{name}</h3>
                    <p className="mt-1 text-xs text-white/80">{courseCount} {courseCount === 1 ? 'course' : 'courses'}</p>
                  </div>
                </Card>
              </Link>
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <RevealItem>
          <SectionHeading
            eyebrow="From the learner community"
            title="Small wins, shared."
            description="A few honest notes from people learning in their own way."
          />
        </RevealItem>
        <RevealItem className="mx-auto w-full max-w-3xl">
          <div aria-live="polite" className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -18 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
              >
                <Card className="p-6 sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <Quote size={28} className="text-accent-300" aria-hidden="true" />
                    <span className="text-sm tracking-wide text-amber-500" aria-label={`${currentTestimonial.rating} out of 5 stars`}>
                      {'★'.repeat(currentTestimonial.rating)}{'☆'.repeat(5 - currentTestimonial.rating)}
                    </span>
                  </div>
                  <blockquote className="mt-5 font-display text-lg font-medium leading-8 text-content sm:text-xl">
                    “{currentTestimonial.quote}”
                  </blockquote>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar src={currentTestimonial.photo} name={currentTestimonial.name} size="lg" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-content">{currentTestimonial.name}</p>
                        <p className="truncate text-xs text-muted">{currentTestimonial.role} · {currentTestimonial.college}</p>
                        <p className="mt-1 truncate text-xs font-medium text-accent-600">{currentTestimonial.course}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={showPreviousTestimonial} aria-label="Previous testimonial" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                        <ChevronLeft size={18} />
                      </button>
                      <span className="text-xs tabular-nums text-muted">{testimonialIndex + 1} / {testimonials.length}</span>
                      <button type="button" onClick={showNextTestimonial} aria-label="Next testimonial" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealItem>
      </RevealSection>

      <RevealSection>
        <RevealItem>
          <Card className="group grid overflow-hidden p-0 md:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-11">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-600">{homeCallToAction.eyebrow}</p>
              <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold tracking-tight text-content sm:text-3xl">
                {homeCallToAction.title}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">{homeCallToAction.description}</p>
              <Link to="/courses" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                Find your first course <ArrowRight size={16} />
              </Link>
            </div>
            <div className="group relative min-h-56 overflow-hidden md:min-h-full">
              <ImageWithFallback
                src={callToActionCourse.thumbnail}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackClassName={`bg-gradient-to-br ${callToActionCourse.accent}`}
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${callToActionCourse.accent} opacity-35 mix-blend-multiply`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-xs font-medium text-white/80">A learner favorite</p>
                <p className="mt-1 font-display text-lg font-semibold">{callToActionCourse.title}</p>
                <p className="mt-1 text-xs text-white/80">with {callToActionCourse.instructor}</p>
              </div>
            </div>
          </Card>
        </RevealItem>
      </RevealSection>
    </div>
  )
}
