import {Link} from 'react-router-dom'
import type {CtaLink} from '../lib/types'

type Props = {
  title?: string
  body?: string
  button?: CtaLink
}

export function CtaSection({title, body, button}: Props) {
  if (!title) return null
  return (
    <section className="bg-primary text-primary-foreground py-20 md:py-28">
      <div className="max-w-container mx-auto px-container-x md:px-container-x-md text-center max-w-3xl">
        <h2 className="font-display text-4xl md:text-6xl uppercase leading-[0.95] mb-6">{title}</h2>
        <p className="text-lg md:text-xl leading-relaxed mb-8 opacity-90">{body}</p>
        {button?.href && (
          <Link
            to={button.href}
            className="inline-flex items-center justify-center bg-ink text-ink-foreground font-heading font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-sm hover:bg-background hover:text-ink transition-colors duration-base"
          >
            {button.label}
          </Link>
        )}
      </div>
    </section>
  )
}
