import {Link} from 'react-router-dom'
import type {SiteSettings} from '../lib/types'

type Props = {
  settings: SiteSettings | null
}

const nav = [
  {href: '/portfolio', label: 'Portfolio'},
  {href: '/about', label: 'About'},
  {href: '/pricing', label: 'Pricing'},
  {href: '/contact', label: 'Contact'},
]

export function Header({settings}: Props) {
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="max-w-container mx-auto px-container-x md:px-container-x-md py-5 flex items-center justify-between">
        <Link to="/" className="font-display text-xl uppercase leading-none">
          <span className="text-ink">{settings?.wordmarkPart1 ?? 'devil'}</span>
          <span className="text-primary"> {settings?.wordmarkPart2 ?? 'digital'}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="font-heading font-semibold text-sm uppercase tracking-wider text-ink hover:text-primary transition-colors duration-fast"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
