import React from 'react'

import { basics, education, languages } from '../data'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="scroll-mt-16 outline-none"
    >
      <div className="mx-auto max-w-[1360px] px-5 pb-20 pt-12 md:px-12 md:pb-32 md:pt-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="about-title" className="display text-5xl md:text-7xl lg:col-span-4">
              About
            </h2>
            <div className="lg:col-span-8">
              <p className="max-w-[60ch] text-pretty text-xl leading-relaxed md:text-2xl md:leading-relaxed">
                {basics.summary}
              </p>
              <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
                {languages.map(({ name, level }) => (
                  <div key={name}>
                    <dt className="text-lg font-semibold">{name}</dt>
                    <dd className="text-muted">{level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="display mt-20 text-4xl md:mt-28 md:text-5xl">Education</h3>
          <ol className="mt-8 border-b border-line md:mt-10">
            {education.map((entry) => (
              <li
                key={entry.program}
                className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12"
              >
                <div className="flex items-baseline justify-between gap-4 lg:col-span-4 lg:block">
                  <p className="display whitespace-nowrap text-2xl text-accent md:text-3xl">
                    {entry.period}
                  </p>
                  <p className="text-muted lg:mt-2">{entry.status}</p>
                </div>
                <div className="lg:col-span-8">
                  <h4 className="text-balance text-xl font-semibold leading-snug md:text-2xl">
                    {entry.program}
                  </h4>
                  <p className="mt-1.5 text-lg text-muted">{entry.institution}</p>
                  {entry.coursework.length > 0 && (
                    <p className="mt-4 max-w-[60ch] leading-relaxed">
                      <span className="text-muted">Coursework: </span>
                      {entry.coursework.join(', ')}
                    </p>
                  )}
                  {entry.website && (
                    <ExternalLink href={entry.website} className="mt-2 text-accent">
                      marstech.lk
                    </ExternalLink>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
