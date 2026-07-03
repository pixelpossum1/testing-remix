import {Link} from 'react-router-dom'
import type {SiteSettings} from '../lib/types'

type Props = {
  settings: SiteSettings | null
}

export function Footer({settings}: Props) {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="max-w-container mx-auto px-container-x md:px-container-x-md py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl uppercase leading-none mb-4">
            {settings?.wordmarkPart1} {settings?.wordmarkPart2}
          </p>
          <p className="text-ink-foreground/70 leading-relaxed">{settings?.footerTagline}</p>
        </div>
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-ink-foreground/50 mb-4">
            Site
          </p>
          <div className="flex flex-col gap-2">
            <Link to="/portfolio" className="hover:text-primary transition-colors">
              Portfolio
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link to="/pricing" className="hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-ink-foreground/50 mb-4">
            Studio
          </p>
          <p className="text-ink-foreground/80">{settings?.contactStudio}</p>
          <p className="text-ink-foreground/80 mt-2">{settings?.contactEmail}</p>
          <p className="text-ink-foreground/80">{settings?.contactPhone}</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md py-6 text-sm text-ink-foreground/60">
          <p>
            © {new Date().getFullYear()} {settings?.brandName}. All rights reserved.
          </p>
          <p className="mt-3 max-w-2xl">{settings?.footerAcknowledgement}</p>
        </div>
      </div>
    </footer>
  )
}
