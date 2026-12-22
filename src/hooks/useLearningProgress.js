import { useEffect, useMemo, useState } from 'react'
import { courses } from '../data/courses.js'
import { initialProgress } from '../data/studentProgress.js'

const STORAGE_KEY = 'learnsphere-learning-progress'

function readProgress() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return initialProgress

    const parsed = JSON.parse(stored)
    if (
      !Array.isArray(parsed.enrolledCourseIds) ||
      typeof parsed.completedLessons !== 'object' ||
      parsed.completedLessons === null
    ) {
      console.error('LearnSphere progress data is invalid; using the starter progress.')
      return initialProgress
    }

    const courseById = new Map(courses.map((course) => [course.id, course]))
    const enrolledCourseIds = parsed.enrolledCourseIds.filter((courseId) => courseById.has(courseId))
    const completedLessons = { ...initialProgress.completedLessons }

    for (const [courseId, lessons] of Object.entries(parsed.completedLessons)) {
      const course = courseById.get(courseId)
      if (!course || !Array.isArray(lessons)) continue
      const knownLessons = new Set(course.lessons.map((lesson) => lesson.title))
      completedLessons[courseId] = lessons.filter(
        (lesson) => typeof lesson === 'string' && knownLessons.has(lesson),
      )
    }

    return {
      enrolledCourseIds: [...new Set([...initialProgress.enrolledCourseIds, ...enrolledCourseIds])],
      completedLessons,
    }
  } catch (error) {
    console.error('LearnSphere could not read saved progress.', error)
    return initialProgress
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState(readProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch (error) {
      console.error('LearnSphere could not save learning progress.', error)
    }
  }, [progress])

  const enrolledCourseIds = useMemo(
    () => new Set(progress.enrolledCourseIds),
    [progress.enrolledCourseIds],
  )

  function enroll(courseId) {
    setProgress((current) => ({
      ...current,
      enrolledCourseIds: current.enrolledCourseIds.includes(courseId)
        ? current.enrolledCourseIds
        : [...current.enrolledCourseIds, courseId],
    }))
  }

  function toggleLesson(courseId, lessonTitle) {
    setProgress((current) => {
      const completed = current.completedLessons[courseId] ?? []
      const isComplete = completed.includes(lessonTitle)

      return {
        ...current,
        completedLessons: {
          ...current.completedLessons,
          [courseId]: isComplete
            ? completed.filter((lesson) => lesson !== lessonTitle)
            : [...completed, lessonTitle],
        },
      }
    })
  }

  function getCompletedLessons(courseId) {
    return progress.completedLessons[courseId] ?? []
  }

  function getCourseProgress(course) {
    if (!course?.lessons.length) return 0
    return Math.round((getCompletedLessons(course.id).length / course.lessons.length) * 100)
  }

  return {
    enrolledCourseIds,
    enroll,
    getCompletedLessons,
    getCourseProgress,
    toggleLesson,
  }
}
