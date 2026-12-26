import React from 'react'

import { certifications } from '../data'
import { CopyButton } from './CopyButton'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

export function Certificates() {
  return (
    <section
      id="certificates"
      tabIndex={-1}
      aria-labelledby="certificates-title"
      className="mx-auto max-w-[1360px] scroll-mt-16 px-5 pb-20 pt-8 outline-none md:px-12 md:pb-32"
    >
      <Reveal>
        <h2 id="certificates-title" className="display text-5xl md:text-7xl">
          Certificates
        </h2>
        <ul className="mt-10 border-b border-line md:mt-14">
          {certifications.map((certificate) => (
            <li
              key={certificate.title}
              className="grid gap-x-8 gap-y-2 border-t border-line py-6 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="lg:col-span-8">
                <h3 className="text-xl font-semibold leading-snug md:text-2xl">
                  {certificate.title}
                </h3>
                <p className="mt-1 text-lg text-muted">{certificate.issuer}</p>
                {certificate.verificationCode && certificate.verifyUrl && (
                  <div className="mt-2 flex flex-wrap items-center gap-x-6">
                    <p>
                      <span className="text-muted">Verification code </span>
                      <span className="select-all font-semibold">
                        {certificate.verificationCode}
                      </span>
                    </p>
                    <CopyButton
                      value={certificate.verificationCode}
                      label="Copy code"
                      className="text-accent"
                    />
                    <ExternalLink href={certificate.verifyUrl} className="text-accent">
                      Verify at open.uom.lk
                    </ExternalLink>
                  </div>
                )}
              </div>
              <p className="text-lg lg:col-span-4 lg:text-right">{certificate.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
