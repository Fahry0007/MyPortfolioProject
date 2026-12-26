import React from 'react'
import { ArrowUpRight } from 'lucide-react'

type Props = { href: string; children: React.ReactNode; className?: string }

/** A link that leaves the page. It takes the colour of the text around it. */
export function ExternalLink({ href, children, className = '' }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] duration-150 ease-strong hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      {children}
      <ArrowUpRight aria-hidden size={18} className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
