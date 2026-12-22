import { useEffect, useState } from 'react'
import { studentProfile as defaultProfile } from '../data/studentProfile.js'

const STORAGE_KEY = 'learnsphere-student-profile'
const PROFILE_UPDATED_EVENT = 'learnsphere:student-profile-updated'

function readStudentProfile() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultProfile

    const parsed = JSON.parse(stored)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.name !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.college !== 'string'
    ) {
      throw new Error('Saved student profile is missing required fields.')
    }

    return {
      ...defaultProfile,
      name: parsed.name,
      email: parsed.email,
      college: parsed.college,
    }
  } catch (error) {
    console.error('LearnSphere could not read the saved student profile.', error)
    return defaultProfile
  }
}

export function useStudentProfile() {
  const [profile, setProfile] = useState(readStudentProfile)

  useEffect(() => {
    function syncProfile() {
      setProfile(readStudentProfile())
    }

    window.addEventListener('storage', syncProfile)
    window.addEventListener(PROFILE_UPDATED_EVENT, syncProfile)
    return () => {
      window.removeEventListener('storage', syncProfile)
      window.removeEventListener(PROFILE_UPDATED_EVENT, syncProfile)
    }
  }, [])

  function updateProfile(updates) {
    const nextProfile = {
      ...profile,
      name: updates.name.trim(),
      email: updates.email.trim(),
      college: updates.college.trim(),
    }

    if (!nextProfile.name || !nextProfile.college || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextProfile.email)) {
      throw new Error('Enter a name, a valid email address, and a college.')
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: nextProfile.name,
      email: nextProfile.email,
      college: nextProfile.college,
    }))
    setProfile(nextProfile)
    window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT))
    return nextProfile
  }

  return { profile, updateProfile }
}
