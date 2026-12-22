import { ArrowRight, ArrowUpRight, Clock3, Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Avatar from './ui/Avatar.jsx'
import Badge from './ui/Badge.jsx'
import Button from './ui/Button.jsx'
import ImageWithFallback from './ui/ImageWithFallback.jsx'

export default function CourseCard({
  course,
  progress,
  onEnroll,
  enrolled = false,
  lastLesson,
  nextLesson,
  wishlistSaved = false,
  onToggleWishlist,
}) {
  const studentCount = new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(course.studentCount)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative">
        <Link to={`/courses/${course.id}`} aria-label={`View ${course.title}`} className="group/image relative block h-44 overflow-hidden">
          <ImageWithFallback
            src={course.thumbnail}
            alt={`${course.title} course cover`}
            className="h-full w-full object-cover transition duration-500 group-hover/image:scale-105"
            fallbackClassName={`bg-gradient-to-br ${course.accent}`}
            loading="lazy"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 flex items-center gap-2">
            <Badge className="bg-white/95 text-slate-700 shadow-sm hover:translate-y-0">{course.category}</Badge>
            <Badge className="bg-slate-950/70 text-white backdrop-blur hover:translate-y-0">{course.price}</Badge>
          </span>
        </Link>
        {onToggleWishlist && (
          <button
            type="button"
            aria-label={`${wishlistSaved ? 'Remove from' : 'Add to'} wishlist: ${course.title}`}
            aria-pressed={wishlistSaved}
            title={wishlistSaved ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => onToggleWishlist(course.id)}
            className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-slate-500 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:text-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          >
            <Heart size={17} className={wishlistSaved ? 'fill-rose-500 text-rose-500' : ''} />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">{course.level}</span>
          <span className="flex shrink-0 items-center gap-1 font-semibold text-content">
            <Star size={14} className="fill-amber-400 text-amber-400" /> {course.rating.toFixed(1)}
          </span>
        </div>
        <Link to={`/courses/${course.id}`} className="mt-2 line-clamp-2 min-h-12 font-display text-base font-bold leading-6 text-content transition-colors hover:text-accent-700 dark:hover:text-accent-300">
          {course.title}
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <Avatar src={course.instructorPhoto} name={course.instructor} size="sm" />
          <p className="truncate text-xs text-muted">{course.instructor}</p>
          <span className="ml-auto shrink-0 text-[11px] text-faint">{studentCount} learners</span>
        </div>

        {enrolled && (
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-[11px] font-semibold text-muted">
              <span>{progress === 100 ? 'Completed' : `${progress}% complete`}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-accent-500 transition-all" style={{ width: `${progress}%` }} />
            </div>
            {(lastLesson || nextLesson) && (
              <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-faint">
                {nextLesson ? `Next: ${nextLesson}` : `Last: ${lastLesson}`}
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
          <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-muted">
            <Clock3 size={13} className="shrink-0" /> {course.duration}
            <span aria-hidden="true">·</span> {course.lessons.length} lessons
          </span>
          {onEnroll && !enrolled ? (
            <Button size="sm" onClick={() => onEnroll(course.id)}>
              Enroll <ArrowRight size={14} />
            </Button>
          ) : (
            <Link to={`/courses/${course.id}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-xs font-semibold text-accent-700 transition hover:bg-accent-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:text-accent-300 dark:hover:bg-accent-900/30">
              {onEnroll ? 'Continue' : 'Open course'} <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
