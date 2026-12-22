import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value: controlledValue, defaultValue, onValueChange, className = '', children }) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = controlledValue ?? internalValue
  const setValue = (nextValue) => {
    if (controlledValue === undefined) setInternalValue(nextValue)
    onValueChange?.(nextValue)
  }
  const id = useId()

  return (
    <TabsContext.Provider value={{ value, setValue, id }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ label = 'Options', className = '', children }) {
  const { value, setValue, id } = useTabs()
  const tabs = Array.isArray(children) ? children : [children]

  function handleKeyDown(event) {
    const enabledTabs = tabs.filter((tab) => tab?.props?.value)
    const currentIndex = enabledTabs.findIndex((tab) => tab.props.value === value)
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % enabledTabs.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = enabledTabs.length - 1
    else return

    event.preventDefault()
    const nextTab = enabledTabs[nextIndex]
    setValue(nextTab.props.value)
    document.getElementById(`${id}-tab-${nextTab.props.value}`)?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={`inline-flex flex-wrap gap-1 rounded-xl border border-line bg-soft p-1 ${className}`}
    >
      {children}
    </div>
  )
}

export function Tab({ value, children, className = '' }) {
  const { value: activeValue, setValue, id } = useTabs()
  const selected = value === activeValue
  const tabId = `${id}-tab-${value}`

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={`${id}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={() => setValue(value)}
      className={`min-h-11 rounded-lg px-3.5 py-2 text-sm font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-500 ${
        selected ? 'bg-surface text-content shadow-sm' : 'text-muted hover:text-content'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, className = '', children }) {
  const { value: activeValue, id } = useTabs()

  return (
    <div
      id={`${id}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${id}-tab-${value}`}
      tabIndex={0}
      hidden={value !== activeValue}
      className={`mt-4 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-muted shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 ${className}`}
    >
      {children}
    </div>
  )
}

function useTabs() {
  const context = useContext(TabsContext)
  if (!context) throw new Error('Tabs components must be rendered inside <Tabs>.')
  return context
}
