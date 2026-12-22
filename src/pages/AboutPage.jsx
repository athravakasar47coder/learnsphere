import { useEffect, useMemo, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Database,
  ExternalLink,
  GraduationCap,
  Heart,
  Lightbulb,
  Palette,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import Card from '../components/ui/Card.jsx'
import ImageWithFallback from '../components/ui/ImageWithFallback.jsx'
import { faqs } from '../data/faqs.js'
import { courseCategories, courses } from '../data/courses.js'
import { instructors } from '../data/instructors.js'
import { testimonials } from '../data/testimonials.js'

const categoryIcons = {
  'Web Development': Code2,
  Python: Database,
  'Data Science': BarChart3,
  'AI/ML': Bot,
  Java: Code2,
  'UI/UX': Palette,
  Cloud,
  'Cyber Security': ShieldCheck,
}

const story = [
  {
    year: '2022',
    title: 'A better kind of study group',
    text: 'LearnSphere began with a few students sharing notes and asking how online lessons could feel less like a pile of tabs and more like a path.',
  },
  {
    year: '2024',
    title: 'Small lessons, built with care',
    text: 'We started shaping practical courses with instructors who explain the thinking behind a skill, not only the steps to copy.',
  },
  {
    year: 'Today',
    title: 'A place to keep growing',
    text: 'Now learners can explore eight areas, return to their progress, and find a next lesson that fits into real life.',
  },
]

const principles = [
  {
    kind: 'Our mission',
    title: 'Make learning feel possible.',
    text: 'Give curious people a welcoming place to start, useful lessons to practice, and a clear way to see how far they have come.',
    icon: Compass,
  },
  {
    kind: 'Our vision',
    title: 'A more human internet for learning.',
    text: 'We imagine online education that leaves room for questions, different starting points, and the time it takes to build confidence.',
    icon: Lightbulb,
  },
]

const values = [
  { title: 'Progress over perfection', text: 'One honest step forward matters more than a perfect study plan.', icon: Sprout },
  { title: 'People before jargon', text: 'Clear explanations and thoughtful examples make room for more learners.', icon: Heart },
  { title: 'Curiosity stays welcome', text: 'Good questions are part of learning, not a detour from it.', icon: BookOpen },
]

const collegeMarks = [
  { name: 'Westbridge Institute', mark: 'WI', style: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200' },
  { name: 'Ridgeview College', mark: 'RC', style: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200' },
  { name: 'Northfield University', mark: 'NU', style: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200' },
  { name: 'Eastwood College', mark: 'EC', style: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200' },
]

function RevealSection({ children, className = '', id }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.section
      id={id}
      initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

function RevealItem({ children, className = '', index = 0 }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: 'easeOut', delay: prefersReducedMotion ? 0 : index * 0.07 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, description, className = '' }) {
  return (
    <div className={`mb-5 max-w-2xl ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-700 dark:text-accent-300">{eyebrow}</p>
      <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-muted">{description}</p>}
    </div>
  )
}

function AnimatedStat({ value, suffix = '', label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const formattedCount = useTransform(count, (current) => `${Math.round(current).toLocaleString()}${suffix}`)

  useEffect(() => {
    if (!isInView) return undefined
    if (prefersReducedMotion) {
      count.set(value)
      return undefined
    }

    const controls = animate(count, value, { duration: 1.2, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, isInView, prefersReducedMotion, value])

  return (
    <div className="text-center">
      <p className="font-display text-3xl font-bold tabular-nums text-white sm:text-4xl"><motion.span ref={ref}>{formattedCount}</motion.span></p>
      <p className="mt-1 text-xs font-medium text-white/70 sm:text-sm">{label}</p>
    </div>
  )
}

function InstructorCard({ instructor, index }) {
  const encodedName = encodeURIComponent(`${instructor.name} LearnSphere`)
  const socialLinks = [
    { label: `Search for ${instructor.name} on LinkedIn`, href: `https://www.linkedin.com/search/results/people/?keywords=${encodedName}`, icon: ExternalLink },
    { label: `Search for ${instructor.name} on GitHub`, href: `https://github.com/search?q=${encodeURIComponent(instructor.name)}&type=users`, icon: Code2 },
  ]

  return (
    <RevealItem index={index} className="h-full">
      <Card className="group h-full overflow-hidden p-0">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-accent-100 via-indigo-100 to-violet-200 dark:from-accent-900/60 dark:via-indigo-950 dark:to-violet-900">
          <ImageWithFallback
            src={instructor.photo}
            alt={instructor.name}
            loading="lazy"
            className="size-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-white/90">Connect with {instructor.name.split(' ')[0]}</p>
            <div className="flex items-center gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-content">{instructor.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-accent-700 dark:text-accent-300">{instructor.role}</p>
            </div>
            <Badge tone="neutral">{instructor.courseIds.length} courses</Badge>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">{instructor.bio}</p>
          <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-faint">{instructor.expertise}</p>
        </div>
      </Card>
    </RevealItem>
  )
}

export default function AboutPage() {
  const categoryCounts = useMemo(
    () => courseCategories.map((category) => ({
      category,
      count: courses.filter((course) => course.category === category).length,
      Icon: categoryIcons[category] ?? BookOpen,
    })),
    [],
  )
  const courseEnrollments = courses.reduce((total, course) => total + course.studentCount, 0)
  const contentHours = courses.reduce((total, course) => {
    const duration = course.duration.match(/(?:(\d+)h)?\s*(?:(\d+)m)?/)
    return total + Number(duration?.[1] || 0) * 60 + Number(duration?.[2] || 0)
  }, 0)
  const totalHours = Math.round(contentHours / 60)
  const stats = [
    { label: 'course enrollments', value: courseEnrollments, suffix: '+' },
    { label: 'practical courses', value: courses.length },
    { label: 'hours of course material', value: totalHours, suffix: '+' },
    { label: 'areas to explore', value: courseCategories.length },
  ]
  const representedColleges = testimonials
    .map((testimonial) => testimonial.college)
    .filter((college) => college !== 'Independent learner')
  const uniqueColleges = [...new Set(representedColleges)]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-7xl space-y-12 pb-8 sm:space-y-16"
    >
      <section className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
          <Badge tone="accent"><Heart size={13} className="mr-1.5" /> About LearnSphere</Badge>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold tracking-tight text-content sm:text-4xl lg:text-5xl">
            Make learning feel possible, not overwhelming.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
            We’re building a calmer corner of the internet for people who want to grow. Clear lessons, kind teachers, and room to learn at your own pace.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/courses" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              Find a course <ArrowRight size={16} />
            </Link>
            <a href="#our-story" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              Our story <ArrowRight size={15} />
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {instructors.slice(0, 3).map((instructor) => (
                <Avatar key={instructor.id} src={instructor.photo} name={instructor.name} size="sm" className="ring-2 ring-surface" />
              ))}
            </div>
            <p className="text-xs leading-5 text-muted">
              Thoughtful teachers,<br /><span className="font-semibold text-content">learning alongside you.</span>
            </p>
          </div>
        </div>
        <div className="relative min-h-64 overflow-hidden bg-gradient-to-br from-accent-100 via-violet-100 to-indigo-200 dark:from-accent-900/60 dark:via-violet-950 dark:to-indigo-950 sm:min-h-80 lg:min-h-full">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
            alt="A small team sharing ideas around a table"
            className="absolute inset-0 size-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/15 p-4 text-white shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">A simple belief</p>
            <p className="mt-1 font-display text-lg font-semibold">Everyone deserves a welcoming place to begin.</p>
          </div>
        </div>
      </section>

      <RevealSection id="our-story">
        <SectionHeading
          eyebrow="Where it started"
          title="A small idea, shaped by real study days."
          description="LearnSphere grew from a familiar feeling: wanting to learn something new, but not knowing which open tab to trust or where to pick up tomorrow."
        />
        <div className="relative grid gap-3 md:grid-cols-3 md:gap-5">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-5 hidden h-px bg-line md:block" />
          {story.map((item, index) => (
            <RevealItem key={item.year} index={index} className="relative">
              <Card className="h-full p-5 sm:p-6">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full border-4 border-surface bg-accent-100 font-display text-xs font-bold text-accent-700 dark:bg-accent-900 dark:text-accent-200">{index + 1}</span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-accent-700 dark:text-accent-300">{item.year}</p>
                <h3 className="mt-1 font-display text-base font-bold text-content">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <SectionHeading
          eyebrow="What guides us"
          title="Good learning starts with how people feel."
          description="The details matter, but so does the feeling of being welcome enough to keep going."
        />
        <div className="grid gap-3 md:grid-cols-2">
          {principles.map(({ kind, title, text, icon: Icon }, index) => (
            <RevealItem key={kind} index={index}>
              <Card className="h-full p-5 sm:p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300"><Icon size={20} /></span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">{kind}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-content">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </Card>
            </RevealItem>
          ))}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {values.map(({ title, text, icon: Icon }, index) => (
            <RevealItem key={title} index={index}>
              <Card className="h-full p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-soft text-accent-700 dark:text-accent-300"><Icon size={18} /></span>
                <h3 className="mt-3 font-display font-semibold text-content">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{text}</p>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-accent-800 via-accent-700 to-violet-800 p-6 text-white shadow-card sm:p-8 lg:p-10">
          <div className="mb-6 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">A little momentum</p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Built for learning that fits real life.</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-6 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat, index) => (
              <RevealItem key={stat.label} index={index}>
                <AnimatedStat {...stat} />
              </RevealItem>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we offer"
            title="Start with the subject on your mind."
            description="Practical paths for building skills, trying an idea, or simply following your curiosity."
            className="mb-0"
          />
          <Link to="/courses" className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-accent-700 transition hover:gap-2 dark:text-accent-300">
            Browse all courses <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCounts.map(({ category, count, Icon }, index) => (
            <RevealItem key={category} index={index}>
              <Link to={`/courses?query=${encodeURIComponent(category)}`} className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                <Card className="flex h-full min-h-28 items-center gap-3 p-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 transition group-hover:scale-105 dark:text-accent-300"><Icon size={19} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-content">{category}</span>
                    <span className="mt-1 block text-xs text-muted">{count} {count === 1 ? 'course' : 'courses'} to explore</span>
                  </span>
                  <ArrowRight size={15} className="shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent-600" />
                </Card>
              </Link>
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Meet the instructors"
            title="People who remember what it felt like to begin."
            description="Our instructors bring working experience, patient explanations, and the kind of practical detail that makes a lesson stick."
            className="mb-0"
          />
          <Badge tone="neutral"><Users size={13} className="mr-1.5" /> {instructors.length} thoughtful teachers</Badge>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {instructors.map((instructor, index) => (
            <InstructorCard key={instructor.id} instructor={instructor} index={index} />
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <Card className="overflow-hidden p-5 sm:p-7 lg:p-8">
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Badge tone="success"><CheckCircle2 size={13} className="mr-1.5" /> Why students trust us</Badge>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-content">Clear paths. Human teachers. Progress you can return to.</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Learners find us from campus and beyond. We keep the experience practical and transparent: course outlines up front, thoughtful instructors, and progress saved right in your browser.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-soft px-3 py-1.5 text-xs font-medium text-muted">No confusing prerequisites</span>
                <span className="rounded-full bg-soft px-3 py-1.5 text-xs font-medium text-muted">Learn at your own pace</span>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Campuses in our learner community</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {collegeMarks.filter((college) => uniqueColleges.includes(college.name)).map((college) => (
                  <div key={college.name} className="flex min-h-16 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5">
                    <span aria-hidden="true" className={`flex size-10 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${college.style}`}>{college.mark}</span>
                    <span className="text-sm font-semibold text-content">{college.name}</span>
                  </div>
                ))}
                <div className="flex min-h-16 items-center gap-3 rounded-xl border border-dashed border-line px-3 py-2.5 sm:col-span-2">
                  <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-soft text-muted"><GraduationCap size={19} /></span>
                  <span>
                    <span className="block text-sm font-semibold text-content">And independent learners, too</span>
                    <span className="mt-0.5 block text-xs text-muted">A good place to learn can start anywhere.</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </RevealSection>

      <RevealSection>
        <SectionHeading
          eyebrow="A few helpful answers"
          title="Good questions are always welcome."
          description="A few quick notes about learning with LearnSphere."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <RevealItem key={faq.id} index={index}>
              <details className="group h-full rounded-2xl border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover">
                <summary className="cursor-pointer list-none pr-6 font-display text-sm font-semibold text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
                  <span className="flex items-center justify-between gap-3">{faq.question}<span className="text-lg font-normal text-accent-600 transition group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
              </details>
            </RevealItem>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <Card className="flex flex-col items-start justify-between gap-4 bg-accent-50/70 p-5 dark:bg-accent-900/20 sm:flex-row sm:items-center sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">Come learn with us</p>
            <h2 className="mt-1 font-display text-xl font-bold text-content">Your next small step is a good place to start.</h2>
            <p className="mt-1 text-sm text-muted">Browse the courses, find a topic that feels useful, and take it one lesson at a time.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link to="/courses" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              Explore courses <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              Get in touch
            </Link>
          </div>
        </Card>
      </RevealSection>
    </motion.div>
  )
}
