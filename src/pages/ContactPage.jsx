import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import { faqs } from '../data/faqs.js'

const initialForm = { name: '', email: '', subject: '', message: '' }
const fields = Object.keys(initialForm)

const contactDetails = [
  {
    title: 'Email',
    value: 'hello@learnsphere.example',
    note: 'For course questions, ideas, or just saying hello.',
    href: 'mailto:hello@learnsphere.example',
    icon: Mail,
  },
  {
    title: 'Phone',
    value: '+1 (650) 555-0148',
    note: 'Weekdays, 9 am–5 pm Pacific. Demo contact number.',
    href: 'tel:+16505550148',
    icon: Phone,
  },
  {
    title: 'Campus location',
    value: 'Stanford University',
    note: '450 Jane Stanford Way, Stanford, CA 94305 · sample campus location',
    href: 'https://www.openstreetmap.org/?mlat=37.4275&mlon=-122.1697#map=15/37.4275/-122.1697',
    icon: MapPin,
  },
  {
    title: 'Office hours',
    value: 'Monday–Friday, 9 am–5 pm',
    note: 'Pacific Time · We usually reply within one business day.',
    href: null,
    icon: Clock3,
  },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/learnsphere/', icon: Camera },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/learnsphere/', icon: ExternalLink },
  { label: 'GitHub', href: 'https://github.com/learnsphere', icon: Code2 },
]

function validateField(field, value) {
  const cleanValue = value.trim()
  if (field === 'name' && cleanValue.length < 2) return 'Please enter your name (at least 2 characters).'
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue)) {
    return 'Enter a valid email address, like name@example.com.'
  }
  if (field === 'subject' && !cleanValue) return 'Choose a topic so we know how to help.'
  if (field === 'message' && cleanValue.length < 15) return 'Add a little more detail (at least 15 characters).'
  return ''
}

function validateForm(form) {
  return Object.fromEntries(fields.map((field) => [field, validateField(field, form[field])]))
}

function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [touched, setTouched] = useState({})
  const [isSending, setIsSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const errors = validateForm(form)

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setTouched((current) => ({ ...current, [field]: true }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setTouched(Object.fromEntries(fields.map((field) => [field, true])))

    if (Object.values(errors).some(Boolean)) return

    setIsSending(true)
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    setIsSending(false)
    setSubmitted(true)
  }

  function writeAnotherMessage() {
    setForm(initialForm)
    setTouched({})
    setSubmitted(false)
  }

  return (
    <Card className="p-5 sm:p-7">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="sent"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            role="status"
            className="flex min-h-[440px] flex-col items-start justify-center"
          >
            <motion.span
              initial={prefersReducedMotion ? false : { scale: 0.6, rotate: -12 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300"
            >
              <CheckCircle2 size={26} />
            </motion.span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Message ready</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-content">Thanks for reaching out, {form.name.split(/\s+/)[0]}.</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              Your note has been prepared in this demo. It hasn’t been sent to a server, but we’re glad you took the time to write.
            </p>
            <Button variant="secondary" className="mt-5" onClick={writeAnotherMessage}>Write another message</Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">Send us a note</p>
              <h2 className="mt-1 font-display text-xl font-bold text-content">What’s on your mind?</h2>
              <p className="mt-1 text-sm leading-6 text-muted">All fields are required. We’ll show helpful hints as you fill them in.</p>
            </div>

            <Input
              label="Your name"
              name="name"
              autoComplete="name"
              placeholder="Jordan Davis"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, name: true }))}
              error={touched.name ? errors.name : ''}
              required
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
              error={touched.email ? errors.email : ''}
              required
            />

            <div className="grid gap-1.5">
              <label htmlFor="contact-subject" className="text-sm font-semibold text-content">What can we help with?</label>
              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={(event) => updateField('subject', event.target.value)}
                onBlur={() => setTouched((current) => ({ ...current, subject: true }))}
                aria-invalid={Boolean(touched.subject && errors.subject)}
                aria-describedby={touched.subject && errors.subject ? 'contact-subject-error' : 'contact-subject-hint'}
                className={`min-h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-content shadow-sm outline-none transition hover:border-line-strong focus:border-accent-500 focus:ring-4 focus:ring-accent-500/10 ${
                  touched.subject && errors.subject ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-line'
                }`}
              >
                <option value="">Choose a topic</option>
                <option value="course-guidance">Choosing a course</option>
                <option value="learning-support">Learning or progress support</option>
                <option value="feedback">Share feedback or an idea</option>
                <option value="instructor">Teach with LearnSphere</option>
                <option value="other">Something else</option>
              </select>
              {touched.subject && errors.subject ? (
                <p id="contact-subject-error" className="text-xs font-medium text-rose-600 dark:text-rose-300">{errors.subject}</p>
              ) : (
                <p id="contact-subject-hint" className="text-xs text-muted">Pick the closest fit; we’ll take it from there.</p>
              )}
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-semibold text-content">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={1000}
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                onBlur={() => setTouched((current) => ({ ...current, message: true }))}
                placeholder="Tell us a little about what you need..."
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? 'contact-message-error' : 'contact-message-hint'}
                className={`w-full resize-y rounded-xl border bg-surface px-3.5 py-3 text-sm text-content shadow-sm outline-none transition placeholder:text-faint hover:border-line-strong focus:border-accent-500 focus:ring-4 focus:ring-accent-500/10 ${
                  touched.message && errors.message ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-line'
                }`}
              />
              <div className="flex flex-wrap justify-between gap-2 text-xs">
                {touched.message && errors.message ? (
                  <p id="contact-message-error" className="font-medium text-rose-600 dark:text-rose-300">{errors.message}</p>
                ) : (
                  <p id="contact-message-hint" className="text-muted">A few sentences help us point you in the right direction.</p>
                )}
                <span className="ml-auto text-faint">{form.message.length}/1000</span>
              </div>
            </div>

            <div className="pt-1">
              <Button type="submit" className="w-full sm:w-auto" disabled={isSending}>
                {isSending ? (
                  <>
                    <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Preparing your message…
                  </>
                ) : (
                  <>Send message <ArrowRight size={16} /></>
                )}
              </Button>
              <p className="mt-2 text-xs leading-5 text-faint">This frontend demo simulates sending; your details aren’t submitted or stored.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  )
}

function ContactFaqs() {
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id ?? null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {faqs.map((faq) => {
        const isOpen = openFaqId === faq.id
        const panelId = `contact-${faq.id}-answer`

        return (
          <div key={faq.id} className="h-fit overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenFaqId((current) => current === faq.id ? null : faq.id)}
              className="flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left font-display text-sm font-semibold text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent-500 sm:px-5"
            >
              {faq.question}
              <ChevronDown size={17} className={`shrink-0 text-accent-600 transition-transform duration-200 dark:text-accent-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={panelId}
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-line px-4 py-3 text-sm leading-6 text-muted sm:px-5">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function ContactPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-7xl space-y-8 pb-8 sm:space-y-10"
    >
      <section className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent-50 via-surface to-violet-50 p-6 dark:from-accent-950/40 dark:via-surface dark:to-violet-950/30 sm:p-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full bg-accent-200/50 blur-3xl dark:bg-accent-700/15" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-700 dark:text-accent-300">Contact LearnSphere</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-content sm:text-4xl">We’re listening.</h2>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            Questions, ideas, or feedback about a course? Tell us what’s on your mind. A thoughtful note is always welcome.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5"><MessageCircle size={14} className="text-accent-600" /> Real people, kind replies</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 size={14} className="text-accent-600" /> Usually within one business day</span>
          </div>
        </div>
      </section>

      <section aria-label="Contact information" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {contactDetails.map(({ title, value, note, href, icon: Icon }) => {
          const content = (
            <>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-900/35 dark:text-accent-300"><Icon size={18} /></span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-muted">{title}</span>
                <span className="mt-1 block text-sm font-semibold text-content">{value}</span>
                <span className="mt-1 block text-xs leading-5 text-faint">{note}</span>
              </span>
            </>
          )

          return href ? (
            <a key={title} href={href} target={title === 'Campus location' ? '_blank' : undefined} rel={title === 'Campus location' ? 'noreferrer' : undefined} className="flex min-w-0 gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500">
              {content}
            </a>
          ) : (
            <Card key={title} className="flex min-w-0 gap-3 p-4">
              {content}
            </Card>
          )
        })}
      </section>

      <section className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <ContactForm />
        <div className="space-y-5">
          <Card className="overflow-hidden p-0">
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-700 dark:text-accent-300">Find the campus</p>
                <h2 className="mt-1 font-display text-lg font-bold text-content">A sample place to meet and learn.</h2>
                <p className="mt-1 text-xs leading-5 text-muted">Illustrative location only; LearnSphere is a browser-based learning demo.</p>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-soft text-muted"><MapPin size={17} /></span>
            </div>
            <div className="aspect-[4/3] overflow-hidden border-y border-line bg-soft sm:aspect-[16/10]">
              <iframe
                title="OpenStreetMap view of Stanford University"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.1800%2C37.4150%2C-122.1550%2C37.4300&layer=mapnik&marker=37.4275%2C-122.1697"
                className="size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 p-4 sm:px-5">
              <p className="text-xs text-muted">Stanford University · Stanford, California</p>
              <a
                href="https://www.openstreetmap.org/?mlat=37.4275&mlon=-122.1697#map=15/37.4275/-122.1697"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-accent-700 hover:underline dark:text-accent-300"
              >
                Open map <ExternalLink size={13} />
              </a>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-content">Find us around the web</h2>
            <p className="mt-1 text-sm text-muted">Follow along for course highlights, new lessons, and small study ideas.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-xs font-semibold text-content transition hover:-translate-y-0.5 hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  <Icon size={15} className="text-accent-600 dark:text-accent-300" /> {label}
                </a>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-700 dark:text-accent-300">Quick answers</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-content sm:text-3xl">Before you send a note.</h2>
            <p className="mt-2 text-sm leading-6 text-muted">A few answers that might save you a little time.</p>
          </div>
          <Link to="/about" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300">
            More about LearnSphere <ArrowRight size={15} />
          </Link>
        </div>
        <ContactFaqs />
      </section>
    </motion.div>
  )
}
