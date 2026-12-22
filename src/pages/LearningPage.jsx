import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, CheckCircle2 } from 'lucide-react'
import CourseCard from '../components/CourseCard.jsx'
import { courses } from '../data/courses.js'
import { progressByCourseId } from '../data/studentProgress.js'
import { useLearningProgress } from '../hooks/useLearningProgress.js'
import { Link } from 'react-router-dom'

const filters = ['All courses', 'In progress', 'Completed']

export default function LearningPage() {
  const [filter, setFilter] = useState('All courses')
  const { enrolledCourseIds, getCourseProgress } = useLearningProgress()
  const enrolledCourses = useMemo(
    () => courses.filter((course) => enrolledCourseIds.has(course.id)),
    [enrolledCourseIds],
  )
  const visibleCourses = enrolledCourses.filter((course) => {
    const courseProgress = getCourseProgress(course)
    if (filter === 'In progress') return courseProgress > 0 && courseProgress < 100
    if (filter === 'Completed') return courseProgress === 100
    return true
  })

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-7">
      <section className="flex flex-col justify-between gap-5 rounded-[26px] bg-gradient-to-r from-[#182052] to-[#5846a5] p-6 text-white sm:flex-row sm:items-center sm:px-9 sm:py-8">
        <div className="max-w-lg">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">Your personal library</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Learning, your way.</h2>
          <p className="mt-2 text-sm leading-6 text-indigo-100/80">Come back to a course whenever you like. Your progress is saved right here on this device.</p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center backdrop-blur">
            <p className="font-display text-2xl font-extrabold">{enrolledCourses.length}</p>
            <p className="mt-1 text-[11px] text-indigo-100">courses joined</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center backdrop-blur">
            <p className="font-display text-2xl font-extrabold">{enrolledCourses.filter((course) => getCourseProgress(course) === 100).length}</p>
            <p className="mt-1 text-[11px] text-indigo-100">completed</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">My courses</h3>
            <p className="mt-1 text-sm text-slate-400">All the good things you’re learning.</p>
          </div>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} className={`min-h-11 rounded-lg px-3 py-2 text-xs font-bold transition ${filter === item ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        {visibleCourses.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleCourses.map((course, index) => (
              <motion.div key={course.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <CourseCard
                  course={course}
                  enrolled
                  progress={getCourseProgress(course)}
                  lastLesson={progressByCourseId[course.id]?.lastLesson}
                  nextLesson={progressByCourseId[course.id]?.nextLesson}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            {filter === 'Completed' ? <CheckCircle2 className="mx-auto text-slate-300" size={30} /> : <BookOpen className="mx-auto text-slate-300" size={30} />}
            <p className="mt-3 font-semibold text-slate-700">Nothing here just yet</p>
            <p className="mt-1 text-sm text-slate-400">Explore the library and find a course that sparks your interest.</p>
            <Link to="/courses" className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700">Explore courses</Link>
          </div>
        )}
      </section>
    </motion.div>
  )
}
