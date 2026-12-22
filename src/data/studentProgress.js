export const studentProgress = [
  {
    courseId: 'react-interfaces',
    percentage: 43,
    lastLesson: 'Props, state, and a first page',
    nextLesson: 'Make the interface respond',
    completedLessons: [
      'A friendly start with React',
      'Think in components',
      'Props, state, and a first page',
    ],
  },
  {
    courseId: 'python-automation',
    percentage: 57,
    lastLesson: 'Automate a folder tidy-up',
    nextLesson: 'Use an API without the fuss',
    completedLessons: [
      'Get comfortable in Python',
      'Work with lists and dictionaries',
      'Read and write useful files',
      'Automate a folder tidy-up',
    ],
  },
  {
    courseId: 'data-storytelling',
    percentage: 33,
    lastLesson: 'Notice the shape of the data',
    nextLesson: 'Choose a chart with a purpose',
    completedLessons: [
      'Find the question behind the chart',
      'Notice the shape of the data',
    ],
  },
  {
    courseId: 'ui-design-foundations',
    percentage: 100,
    lastLesson: 'Share your choices with confidence',
    nextLesson: 'Course complete — revisit any lesson',
    completedLessons: [
      'See hierarchy in everyday screens',
      'Make type easier to read',
      'Use color with a little restraint',
      'Build a layout on a simple grid',
      'Design useful states and feedback',
      'Polish a screen without overworking it',
      'Share your choices with confidence',
    ],
  },
  {
    courseId: 'cloud-foundations',
    percentage: 17,
    lastLesson: 'What people mean by “the cloud”',
    nextLesson: 'Choose a service for the job',
    completedLessons: ['What people mean by “the cloud”'],
  },
]

export const progressByCourseId = Object.fromEntries(
  studentProgress.map((item) => [item.courseId, item]),
)

export const initialProgress = {
  enrolledCourseIds: studentProgress.map((item) => item.courseId),
  completedLessons: Object.fromEntries(
    studentProgress.map((item) => [item.courseId, item.completedLessons]),
  ),
}
