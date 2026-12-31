import React, { useEffect, useState } from 'react'

import { About } from './components/About'
import { Certificates } from './components/Certificates'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SiteHeader } from './components/SiteHeader'
import { Skills } from './components/Skills'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { theme: initialTheme, phone } = { ...args, ...props }
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => setTheme(initialTheme), [initialTheme])

  return (
    <div data-theme={theme} className="min-h-screen bg-ground font-sans text-ink antialiased">
      <SiteHeader theme={theme} onThemeChange={setTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Contact phone={phone} />
      </main>
    </div>
  )
}

export const args = {
  theme: 'light',
  phone: 'visible',
}

export const argTypes = {
  theme: { control: 'radio', options: ['light', 'dark'] },
  phone: { control: 'radio', options: ['visible', 'masked', 'hidden'] },
}
