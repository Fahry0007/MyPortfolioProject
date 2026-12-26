import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { basics, goToSection, sections } from '../data'
import { ThemeToggle } from './ThemeToggle'

type Props = { theme: string; onThemeChange: (theme: string) => void }

export function SiteHeader({ theme, onThemeChange }: Props) {
  const [open, setOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="sticky top-0 z-20 border-b border-line bg-ground text-ink"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-5 md:px-12">
        <p className="whitespace-nowrap font-semibold">{basics.name}</p>
        <div className="flex items-center gap-2 lg:gap-6">
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex gap-1">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <motion.a
                    href={`#${id}`}
                    onClick={(event) => goToSection(event, id)}
                    className="block rounded-md px-3 py-2 text-muted transition-colors duration-150 ease-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18 }}
                  >
                    {label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
          >
            {open ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-x-0 top-full border-y border-line bg-ground px-5 py-4 md:px-12 lg:hidden"
          >
          <ul>
            {sections.map(({ id, label }, index) => (
              <motion.li
                key={id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.25,
                  delay: shouldReduceMotion ? 0 : index * 0.04,
                }}
              >
                <motion.a
                  href={`#${id}`}
                  onClick={(event) => {
                    goToSection(event, id)
                    setOpen(false)
                  }}
                  className="display block py-3 text-3xl focus-visible:outline-2 focus-visible:outline-accent"
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.18 }}
                >
                  {label}
                </motion.a>
              </motion.li>
            ))}
          </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
