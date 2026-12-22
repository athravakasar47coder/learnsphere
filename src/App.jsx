import { lazy, Suspense } from 'react'
import { createHashRouter, Navigate, RouterProvider } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import PageLoadingScreen from './components/PageLoadingScreen.jsx'
import RouteErrorPage from './components/RouteErrorPage.jsx'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const ExplorePage = lazy(() => import('./pages/ExplorePage.jsx'))
const LearningPage = lazy(() => import('./pages/LearningPage.jsx'))
const CoursePage = lazy(() => import('./pages/CoursePage.jsx'))
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

const loadPage = (Page) => (
  <Suspense fallback={<PageLoadingScreen />}>
    <Page />
  </Suspense>
)

const router = createHashRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: loadPage(HomePage) },
      { path: 'dashboard', element: loadPage(DashboardPage) },
      { path: 'courses', element: loadPage(ExplorePage) },
      { path: 'explore', element: <Navigate to="/courses" replace /> },
      { path: 'my-learning', element: loadPage(LearningPage) },
      { path: 'courses/:courseId', element: loadPage(CoursePage) },
      { path: 'about', element: loadPage(AboutPage) },
      { path: 'contact', element: loadPage(ContactPage) },
      { path: 'design-system', element: loadPage(DesignSystemPage) },
      { path: '*', element: loadPage(NotFoundPage) },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
