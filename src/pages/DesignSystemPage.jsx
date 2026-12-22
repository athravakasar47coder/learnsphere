import { useCallback, useState } from 'react'
import { ArrowUpRight, Check, Command, Layers3, MousePointer2 } from 'lucide-react'
import Avatar from '../components/ui/Avatar.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Modal from '../components/ui/Modal.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import Skeleton from '../components/ui/Skeleton.jsx'
import { Tab, TabPanel, Tabs, TabsList } from '../components/ui/Tabs.jsx'
import Tooltip from '../components/ui/Tooltip.jsx'

function Section({ title, description, children }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-lg font-semibold tracking-tight text-content">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-muted">{description}</p>}
      </div>
      {children}
    </section>
  )
}

function TokenSwatch({ name, colorClass, value }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className={`h-12 ${colorClass}`} />
      <div className="p-2.5">
        <p className="truncate text-xs font-semibold text-content">{name}</p>
        <p className="mt-0.5 text-[10px] text-muted">{value}</p>
      </div>
    </div>
  )
}

export default function DesignSystemPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const closeDialog = useCallback(() => setDialogOpen(false), [])

  return (
    <div className="mx-auto max-w-5xl space-y-9 pb-10">
      <header className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-9">
        <div className="absolute -right-14 -top-20 size-64 rounded-full bg-accent-100/70 blur-3xl dark:bg-accent-900/30" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold text-accent-700 dark:text-accent-300">
            <Layers3 size={14} /> DESIGN SYSTEM PREVIEW
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-content sm:text-4xl">
            A quieter kind of clarity.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
            A small, consistent set of building blocks for LearnSphere: calm surfaces, considered spacing, and one focused accent.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted">
            <Badge tone="neutral">Inter type</Badge>
            <Badge tone="accent">Indigo / violet accent</Badge>
            <span className="inline-flex items-center gap-1"><Command size={13} /> Light & dark themes</span>
          </div>
        </div>
      </header>

      <Section title="Foundations" description="A neutral canvas, soft surfaces, thin borders, and a single accent ramp.">
        <Card className="p-5 sm:p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Neutral palette</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <TokenSwatch name="Canvas" colorClass="bg-canvas" value="App background" />
            <TokenSwatch name="Surface" colorClass="bg-surface" value="Cards & panels" />
            <TokenSwatch name="Soft" colorClass="bg-soft" value="Subtle fills" />
            <TokenSwatch name="Border" colorClass="bg-line" value="Thin dividers" />
          </div>
          <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wide text-muted">Accent ramp</p>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {[
              ['50', 'bg-accent-50'],
              ['100', 'bg-accent-100'],
              ['200', 'bg-accent-200'],
              ['300', 'bg-accent-300'],
              ['400', 'bg-accent-400'],
              ['500', 'bg-accent-500'],
              ['600', 'bg-accent-600'],
              ['700', 'bg-accent-700'],
              ['800', 'bg-accent-800'],
              ['900', 'bg-accent-900'],
            ].map(([shade, colorClass]) => (
              <TokenSwatch key={shade} name={shade} colorClass={colorClass} value={`accent-${shade}`} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-canvas p-4">
              <p className="text-xs font-medium text-muted">Display / Inter</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-content">Make room to learn.</p>
            </div>
            <div className="rounded-xl border border-line bg-canvas p-4">
              <p className="text-xs font-medium text-muted">Heading / 24px · semibold</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-content">Thoughtful by design</p>
            </div>
            <div className="rounded-xl border border-line bg-canvas p-4">
              <p className="text-xs font-medium text-muted">Body / 14px · regular</p>
              <p className="mt-2 text-sm leading-6 text-muted">Clear language and comfortable line-height keep each lesson easy to follow.</p>
            </div>
          </div>
        </Card>
      </Section>

      <Section title="Buttons & badges" description="Use a clear primary action, calm secondary actions, and small status labels.">
        <Card className="flex flex-wrap items-center gap-3 p-5">
          <Button><Check size={16} /> Primary action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Quiet action</Button>
          <Button variant="danger">Remove</Button>
          <Button size="sm" variant="secondary"><ArrowUpRight size={14} /> Small</Button>
          <Button size="lg">Large button</Button>
          <Button disabled>Unavailable</Button>
        </Card>
        <Card className="flex flex-wrap items-center gap-2 p-5">
          <Badge>Draft</Badge>
          <Badge tone="accent">In progress</Badge>
          <Badge tone="success">Completed</Badge>
          <Badge tone="warning">Needs review</Badge>
          <Badge tone="danger">Overdue</Badge>
        </Card>
      </Section>

      <Section title="Cards, inputs & avatars" description="Reusable surfaces, readable form fields, and friendly learner identities.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge tone="accent">Your next lesson</Badge>
                <h3 className="mt-3 font-display text-base font-semibold text-content">Thinking in components</h3>
                <p className="mt-1 text-sm leading-6 text-muted">Continue with a short lesson and keep your learning streak going.</p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:text-accent-300"><MousePointer2 size={18} /></span>
            </div>
            <ProgressBar className="mt-5" label="Course progress" value={64} showValue />
          </Card>
          <Card className="space-y-4 p-5">
            <Input label="Email address" type="email" placeholder="you@example.com" hint="A sample field with a gentle focus ring." />
            <Input label="Course name" defaultValue="Designing with intention" />
          </Card>
        </div>
        <Card className="flex flex-wrap items-center gap-4 p-5">
          <div className="flex items-center gap-3">
            <Avatar name="Jordan Davis" size="xl" />
            <div><p className="text-sm font-semibold text-content">Jordan Davis</p><p className="mt-0.5 text-xs text-muted">Learner profile</p></div>
          </div>
          <span className="h-10 w-px bg-line" />
          <Avatar name="Maya Chen" size="lg" />
          <Avatar name="Amara Okafor" size="md" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200" />
          <Avatar name="Noah Williams" size="sm" className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" />
          <p className="text-xs text-muted">Initials are used when no profile image is set.</p>
        </Card>
      </Section>

      <Section title="Tabs & tooltips" description="Navigate related content with a keyboard-friendly tab list. Hover or focus the tooltip trigger.">
        <Card className="p-5 sm:p-6">
          <Tabs defaultValue="overview">
            <TabsList label="Preview content">
              <Tab value="overview">Overview</Tab>
              <Tab value="lessons">Lessons</Tab>
              <Tab value="resources">Resources</Tab>
            </TabsList>
            <TabPanel value="overview">
              A focused overview keeps the most important course information close at hand, without adding visual noise.
            </TabPanel>
            <TabPanel value="lessons">
              Break the learning path into clear steps. Keyboard users can move between tabs with the arrow keys.
            </TabPanel>
            <TabPanel value="resources">
              Collect notes, references, and practice material in one easy-to-find place.
            </TabPanel>
          </Tabs>
          <div className="mt-6 flex items-center gap-4">
            <Tooltip content="A gentle hint, right when you need it.">
              <Button variant="secondary">Hover or focus me</Button>
            </Tooltip>
            <p className="text-xs text-muted">Tip: this tooltip is also available on keyboard focus.</p>
          </div>
        </Card>
      </Section>

      <Section title="Modal & skeleton" description="Keep focused actions accessible and make loading states feel calm.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card className="flex flex-col items-start justify-center p-5">
            <p className="text-sm font-semibold text-content">A focused dialog</p>
            <p className="mt-1 text-sm leading-6 text-muted">Opens with focus management, Escape-to-close, and a clear dismissal action.</p>
            <Button className="mt-4" onClick={() => setDialogOpen(true)}>Open preview modal</Button>
          </Card>
          <Card role="status" aria-label="Loading course preview" aria-busy="true" className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-2.5 w-1/2" /></div>
            </div>
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-3 w-2/3" />
          </Card>
        </div>
      </Section>

      <Modal
        open={dialogOpen}
        onClose={closeDialog}
        title="A little more focus"
        description="A dialog for one small decision, without leaving the page."
      >
        <p className="text-sm leading-6 text-muted">
          This preview modal traps keyboard focus, closes with Escape, and returns focus to the button that opened it.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={closeDialog}>Not now</Button>
          <Button onClick={closeDialog}>Sounds good</Button>
        </div>
      </Modal>
    </div>
  )
}
