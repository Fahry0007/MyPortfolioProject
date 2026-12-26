import React from 'react'

import { otherSkills, webTechnologies } from '../data'
import { Reveal } from './Reveal'

/** The three web technologies are what he is hired for, so they carry the section. */
export function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
      className="mx-auto max-w-[1360px] scroll-mt-16 px-5 outline-none md:px-12"
    >
      <Reveal>
        <div className="border-t border-line py-16 md:py-24">
          <h2 id="skills-title" className="text-2xl font-semibold">
            Skills
          </h2>
          <div className="@container mt-6">
            <ul
              aria-label="Web technologies"
              className="display flex flex-wrap gap-x-[3cqw] gap-y-2 text-[18cqw] text-accent md:flex-nowrap md:text-[9cqw]"
            >
              {webTechnologies.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <dl className="mt-14 grid gap-y-7 md:mt-20">
            {otherSkills.map(({ group, items }) => (
              <div key={group} className="grid gap-x-8 gap-y-1 lg:grid-cols-12 lg:items-baseline">
                <dt className="text-lg text-muted lg:col-span-4">{group}</dt>
                <dd className="text-xl font-semibold leading-snug md:text-2xl lg:col-span-8">
                  {items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
