import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Download, Eye } from 'lucide-react'

import { basics, goToSection } from '../data'
import portrait from '../portrait.webp'
import { Reveal } from './Reveal'

/** The name leads; the portrait sits beside it on a blue panel, and below it on a phone. */
export function Hero() {
  const [first, last] = basics.name.split(' ')
  const shouldReduceMotion = useReducedMotion()
  const [downloadConfirmed, setDownloadConfirmed] = useState(false)
  const downloadTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (downloadTimer.current !== null) {
        window.clearTimeout(downloadTimer.current)
      }
    }
  }, [])

  function confirmDownload() {
    setDownloadConfirmed(true)
    if (downloadTimer.current !== null) {
      window.clearTimeout(downloadTimer.current)
    }
    downloadTimer.current = window.setTimeout(() => setDownloadConfirmed(false), 1500)
  }

  return (
    <section aria-label="Introduction" className="mx-auto max-w-[1360px] px-5 md:px-12">
      <div className="@container py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_34%] lg:items-center lg:gap-8">
          <motion.div
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 } },
            }}
          >
            <motion.h1
              className="display text-[18cqw] lg:text-[11.4cqw]"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: shouldReduceMotion ? 0 : 0.7, ease: [0.23, 1, 0.32, 1] },
                },
              }}
            >
              <span className="block">{first} </span>
              <span className="block">{last}</span>
            </motion.h1>
            <motion.p
              className="mt-6 text-xl font-semibold text-accent md:text-3xl lg:mt-8"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: shouldReduceMotion ? 0 : 0.6 },
                },
              }}
            >
              {basics.role}
            </motion.p>
            <motion.p
              className="mt-3 text-lg leading-relaxed text-muted"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: shouldReduceMotion ? 0 : 0.6 },
                },
              }}
            >
              {basics.location}
              <span className="block">Available {basics.availability.join(', ')}</span>
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: shouldReduceMotion ? 0 : 0.6 },
                },
              }}
            >
              <a
                href="#projects"
                onClick={(event) => goToSection(event, 'projects')}
                className="inline-flex h-12 items-center whitespace-nowrap rounded-md bg-brand px-5 font-semibold text-on-brand transition-[background-color,scale] duration-150 ease-strong hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
              >
                See projects
              </a>
              <a
                href="#contact"
                onClick={(event) => goToSection(event, 'contact')}
                className="inline-flex h-12 items-center whitespace-nowrap rounded-md border border-muted px-5 font-semibold transition-[border-color,scale] duration-150 ease-strong hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
              >
                Get in touch
              </a>
              <a
                href="/Fahry_Fareetheen_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Fahry Fareetheen CV in a new tab"
                className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-md border border-muted px-5 font-semibold transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:bg-accent/5 hover:shadow-[0_6px_18px_rgba(45,91,255,0.12)] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
              >
                <Eye
                  aria-hidden
                  size={18}
                  className="transition-transform duration-200 ease-out group-hover:scale-110 motion-reduce:transform-none"
                />
                View CV
              </a>
              <a
                href="/Fahry_Fareetheen_CV.pdf"
                download="Fahry_Fareetheen_CV.pdf"
                aria-label="Download Fahry Fareetheen CV"
                onClick={confirmDownload}
                className="group inline-flex h-12 min-w-[146px] items-center gap-2 whitespace-nowrap rounded-md border border-muted px-5 font-semibold transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent hover:bg-accent/5 hover:shadow-[0_6px_18px_rgba(45,91,255,0.12)] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
              >
                {downloadConfirmed ? (
                  <>
                    <span className="grid size-[18px] place-items-center rounded-full ring-1 ring-accent transition-transform duration-200 ease-out motion-reduce:transform-none">
                      <Check aria-hidden size={12} />
                    </span>
                    <span aria-live="polite">Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download
                      aria-hidden
                      size={18}
                      className="transition-transform duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transform-none"
                    />
                    <span>Download CV</span>
                  </>
                )}
              </a>
            </motion.div>
          </motion.div>
          <Reveal delay={0.2}>
            <div className="group aspect-[900/1157] w-full max-w-md overflow-hidden rounded-lg bg-brand">
              <img
                src={portrait}
                alt="Portrait of Fahry Fareetheen in a dark suit and navy tie"
                className="size-full object-cover transition-transform duration-700 ease-strong group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
