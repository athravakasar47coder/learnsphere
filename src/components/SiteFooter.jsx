import { useState } from 'react'
import { ArrowRight, Camera, Code2, ExternalLink, Heart, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { courseCategories } from '../data/courses.js'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Courses', to: '/courses' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const footerSocials = [
  { label: 'Instagram', href: 'https://www.instagram.com/learnsphere/', icon: Camera },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/learnsphere/', icon: ExternalLink },
  { label: 'GitHub', href: 'https://github.com/learnsphere', icon: Code2 },
]

export default function SiteFooter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event) {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1600px] px-4 py-9 pb-28 sm:px-7 sm:py-10 sm:pb-28 lg:px-9 lg:pb-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.2fr_1.4fr] lg:gap-10">
          <div>
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-display text-lg font-bold tracking-tight text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500">
              <span className="flex size-8 items-center justify-center rounded-xl bg-accent-600 text-white"><Heart size={16} fill="currentColor" /></span>
              LearnSphere
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
              A calmer place to build useful skills, one curious question and one small lesson at a time.
            </p>
            <div className="mt-4 flex items-center gap-2">
              {footerSocials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`LearnSphere on ${label}`}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-muted transition hover:-translate-y-0.5 hover:border-accent-300 hover:bg-accent-50 hover:text-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:hover:bg-accent-900/30 dark:hover:text-accent-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-content">Quick links</h2>
            <ul className="mt-3 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted transition hover:text-accent-700 dark:hover:text-accent-300">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-content">Explore topics</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
              {courseCategories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/courses?query=${encodeURIComponent(category)}`}
                    className="inline-flex min-h-11 min-w-11 items-center text-xs leading-5 text-muted transition hover:text-accent-700 dark:hover:text-accent-300"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-content">A little learning in your inbox</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Occasional course picks and small ideas to keep your curiosity company.</p>
            {subscribed ? (
              <p role="status" className="mt-3 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800 dark:bg-emerald-900/25 dark:text-emerald-200">
                Thanks for signing up. This demo keeps your email on this page only; nothing is sent to a server.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3">
                <label className="sr-only" htmlFor="footer-newsletter-email">Email for newsletter</label>
                <div className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <Mail size={15} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="min-h-11 w-full rounded-xl border border-line bg-canvas pl-9 pr-3 text-xs text-content outline-none transition placeholder:text-faint hover:border-line-strong focus:border-accent-500 focus:ring-4 focus:ring-accent-500/10"
                    />
                  </div>
                  <button
                    type="submit"
                    aria-label="Join the newsletter"
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-600 text-white transition hover:-translate-y-0.5 hover:bg-accent-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LearnSphere. All rights reserved.</p>
          <p>Made for curious minds, wherever they’re learning.</p>
        </div>
      </div>
    </footer>
  )
}
