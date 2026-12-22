import { useEffect, useState } from 'react'

const STORAGE_KEY = 'learnsphere-course-quiz-results'

function readResults() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return {}

    const parsed = JSON.parse(stored)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      console.error('LearnSphere quiz results are invalid; using an empty result history.')
      return {}
    }

    return Object.fromEntries(
      Object.entries(parsed).filter(([, result]) => (
        result &&
        Number.isInteger(result.score) &&
        result.score >= 0 &&
        result.score <= 5 &&
        typeof result.completedAt === 'string'
      )),
    )
  } catch (error) {
    console.error('LearnSphere could not read saved quiz results.', error)
    return {}
  }
}

export function useCourseQuizResults(courseId) {
  const [results, setResults] = useState(readResults)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results))
    } catch (error) {
      console.error('LearnSphere could not save quiz results.', error)
    }
  }, [results])

  function saveResult(score) {
    if (!Number.isInteger(score) || score < 0 || score > 5) {
      throw new Error('A quiz score must be an integer from 0 to 5.')
    }

    setResults((current) => ({
      ...current,
      [courseId]: { score, total: 5, completedAt: new Date().toISOString() },
    }))
  }

  return { result: results[courseId] ?? null, saveResult }
}
