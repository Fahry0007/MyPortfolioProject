import React from 'react'

import { basics } from '../data'
import { CopyButton } from './CopyButton'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

type Props = { phone: string }

export function Contact({ phone }: Props) {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="scroll-mt-16 border-t border-night-line bg-night text-on-night outline-none"
    >
      <div className="mx-auto max-w-[1360px] px-5 pb-12 pt-16 md:px-12 md:pt-24">
        <Reveal>
          <h2 id="contact-title" className="text-xl font-semibold">
            Contact
          </h2>
          <div className="@container mt-6">
            <a
              href={`mailto:${basics.email}`}
              className="display block whitespace-nowrap text-[7.2cqw] text-on-night transition-colors duration-150 ease-strong hover:text-night-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-night"
            >
              {basics.email}
            </a>
          </div>
          <CopyButton value={basics.email} label="Copy email address" className="mt-3 text-base" />

          <div className="mt-14 grid gap-8 border-t border-night-line pt-8 text-base md:mt-20 md:grid-cols-3">
            <div>
              <p>{basics.location}</p>
              <p className="text-night-muted">{basics.availability.join(', ')}</p>
            </div>
            {phone !== 'hidden' && (
              <div>
                <p>
                  {phone === 'masked' ? (
                    <>
                      <span aria-hidden>+94 •• ••• ••••</span>
                      <span className="sr-only">Phone number hidden</span>
                    </>
                  ) : (
                    <a
                      href={`tel:${basics.phone.replace(/[^\d+]/g, '')}`}
                      className="transition-colors duration-150 ease-strong hover:text-night-accent"
                    >
                      {basics.phone}
                    </a>
                  )}
                </p>
                <p className="text-night-muted">
                  {phone === 'masked' ? 'Phone number kept private' : 'Phone'}
                </p>
              </div>
            )}
            <div className="-mt-2 flex gap-x-8 md:col-start-3 md:justify-end">
              <ExternalLink href={basics.links.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={basics.links.github}>GitHub</ExternalLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
