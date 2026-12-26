import React from 'react'
import { Moon, Sun } from 'lucide-react'

type Props = { theme: string; onChange: (theme: string) => void }

export function ThemeToggle({ theme, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="flex rounded-full border border-line p-0.5"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={`${label} theme`}
          aria-pressed={theme === value}
          onClick={() => onChange(value)}
          className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-full px-2.5 text-sm font-medium text-muted transition-colors duration-150 ease-strong not-aria-pressed:hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:bg-brand aria-pressed:text-on-brand sm:px-3.5"
        >
          <Icon aria-hidden size={16} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  )
}

const options = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
]
