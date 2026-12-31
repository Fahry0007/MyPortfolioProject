import React from 'react'

import { groupProject, portfolioProject, soloProject } from '../data'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

/** The group project gets the blue band; the solo one follows on the page's own ground. */
export function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="scroll-mt-16 outline-none"
    >
      <div className="bg-brand text-on-brand">
        <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-12 md:py-24">
          <Reveal>
            <h2 id="projects-title" className="text-2xl font-semibold">
              Projects
            </h2>
            <div className="@container mt-6">
              <h3 className="display text-[16cqw] lg:text-[8.5cqw]">{groupProject.title}</h3>
            </div>
            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12">
              <div className="text-lg lg:col-span-4">
                <p className="font-semibold">{groupProject.type} project</p>
                <p>{groupProject.stack.join(', ')}</p>
              </div>
              <div className="lg:col-span-8">
                <div className="grid gap-5 text-lg leading-relaxed md:grid-cols-2 md:gap-8">
                  {groupProject.highlights.map((highlight) => (
                    <p key={highlight}>{highlight}</p>
                  ))}
                </div>
                <ExternalLink href={groupProject.repoUrl} className="mt-6 text-lg">
                  sambulider/web-group-01 on GitHub
                </ExternalLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <article className="mx-auto max-w-[1360px] px-5 py-16 md:px-12 md:py-24">
        <Reveal>
          <h3 className="display text-balance text-5xl md:text-7xl">{soloProject.title}</h3>
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12">
            <div className="text-lg lg:col-span-4">
              <p className="font-semibold">{soloProject.type} project</p>
              <p className="text-muted">{soloProject.stack.join(', ')}</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-5 text-lg leading-relaxed md:grid-cols-2 md:gap-8">
                {soloProject.highlights.map((highlight) => (
                  <p key={highlight}>{highlight}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-8 text-lg text-accent">
                <ExternalLink href={soloProject.liveUrl}>Visit the live site</ExternalLink>
                <ExternalLink href={soloProject.repoUrl}>View the code</ExternalLink>
              </div>
            </div>
          </div>
        </Reveal>
      </article>

      <article className="mx-auto max-w-[1360px] px-5 pb-16 md:px-12 md:pb-24">
        <Reveal>
          <h3 className="display text-balance text-5xl md:text-7xl">{portfolioProject.title}</h3>
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12">
            <div className="text-lg lg:col-span-4">
              <p className="font-semibold">{portfolioProject.type} project</p>
              <p className="text-muted">{portfolioProject.stack.join(', ')}</p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-5 text-lg leading-relaxed md:grid-cols-2 md:gap-8">
                {portfolioProject.highlights.map((highlight) => (
                  <p key={highlight}>{highlight}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-8 text-lg text-accent">
                <ExternalLink href={portfolioProject.liveUrl}>Visit the live site</ExternalLink>
                <ExternalLink href={portfolioProject.repoUrl}>View the code</ExternalLink>
              </div>
            </div>
          </div>
        </Reveal>
      </article>
    </section>
  )
}
