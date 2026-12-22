import { useEffect, useState } from 'react'
import { courses } from '../data/courses.js'

const STORAGE_KEY = 'learnsphere-course-wishlist'
const courseIds = new Set(courses.map((course) => course.id))

function readWishlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      console.error('LearnSphere wishlist data is invalid; using an empty wishlist.')
      return []
    }

    return [...new Set(parsed.filter((courseId) => typeof courseId === 'string' && courseIds.has(courseId)))]
  } catch (error) {
    console.error('LearnSphere could not read the saved wishlist.', error)
    return []
  }
}

export function useCourseWishlist() {
  const [wishlist, setWishlist] = useState(readWishlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
    } catch (error) {
      console.error('LearnSphere could not save the course wishlist.', error)
    }
  }, [wishlist])

  function toggleWishlist(courseId) {
    if (!courseIds.has(courseId)) {
      throw new Error(`Unknown course cannot be added to the wishlist: ${courseId}`)
    }

    setWishlist((current) => current.includes(courseId)
      ? current.filter((id) => id !== courseId)
      : [...current, courseId])
  }

  return {
    wishlist: new Set(wishlist),
    toggleWishlist,
  }
}
