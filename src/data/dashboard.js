export const weeklyStudyHours = [
  { week: 'Oct 26', hours: 6.5 },
  { week: 'Nov 2', hours: 8.2 },
  { week: 'Nov 9', hours: 7.4 },
  { week: 'Nov 16', hours: 10.1 },
  { week: 'Nov 23', hours: 8.8 },
  { week: 'Nov 30', hours: 11.6 },
  { week: 'Dec 7', hours: 10.4 },
  { week: 'Dec 14', hours: 13.5 },
]

export const quizScores = [
  { id: 'quiz-react-components', courseId: 'react-interfaces', title: 'Components & props', score: 9, outOf: 10, date: '2026-12-20' },
  { id: 'quiz-python-files', courseId: 'python-automation', title: 'Working with files', score: 8, outOf: 10, date: '2026-12-18' },
  { id: 'quiz-data-charts', courseId: 'data-storytelling', title: 'Choosing the right chart', score: 7, outOf: 10, date: '2026-12-16' },
  { id: 'quiz-ui-hierarchy', courseId: 'ui-design-foundations', title: 'Visual hierarchy', score: 18, outOf: 20, date: '2026-12-13' },
  { id: 'quiz-cloud-basics', courseId: 'cloud-foundations', title: 'Cloud basics', score: 8, outOf: 10, date: '2026-12-11' },
]

export const skillLevels = [
  { name: 'JavaScript', level: 'Confident', score: 68 },
  { name: 'Python', level: 'Growing', score: 52 },
  { name: 'Data storytelling', level: 'Growing', score: 46 },
  { name: 'UI design', level: 'Confident', score: 73 },
  { name: 'Cloud basics', level: 'Getting started', score: 24 },
]

export const recentActivity = [
  { id: 'activity-1', type: 'lesson', title: 'Finished “Props, state, and a first page”', detail: 'Build Interfaces with React', date: '2026-12-21', when: 'Today', courseId: 'react-interfaces' },
  { id: 'activity-2', type: 'quiz', title: 'Scored 9 out of 10', detail: 'Components & props quiz', date: '2026-12-20', when: 'Yesterday', courseId: 'react-interfaces' },
  { id: 'activity-3', type: 'lesson', title: 'Practiced a folder tidy-up script', detail: 'Python for Everyday Automation', date: '2026-12-18', when: 'Dec 18', courseId: 'python-automation' },
  { id: 'activity-4', type: 'lesson', title: 'Found the shape of the data', detail: 'Tell Better Stories with Data', date: '2026-12-16', when: 'Dec 16', courseId: 'data-storytelling' },
  { id: 'activity-5', type: 'certificate', title: 'Earned a course certificate', detail: 'UI Design Foundations', date: '2026-12-13', when: 'Dec 13', courseId: 'ui-design-foundations' },
]

export const upcomingDeadlines = [
  { id: 'deadline-react-project', courseId: 'react-interfaces', title: 'Share your finished React project', dueInDays: 2, kind: 'Project' },
  { id: 'deadline-python-practice', courseId: 'python-automation', title: 'Submit the folder automation exercise', dueInDays: 5, kind: 'Practice' },
  { id: 'deadline-data-story', courseId: 'data-storytelling', title: 'Draft a five-minute data story', dueInDays: 8, kind: 'Project' },
]

export const dashboardStats = {
  weeklyLearningHours: weeklyStudyHours[weeklyStudyHours.length - 1].hours,
  weeklyGoalHours: 16,
  lastWeekHours: weeklyStudyHours[weeklyStudyHours.length - 2].hours,
  completedLessons: 17,
}
