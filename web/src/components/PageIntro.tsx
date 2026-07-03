import type {ReactNode} from 'react'

type Props = {
  kicker?: string
  title?: string
  children?: ReactNode
  className?: string
}

export function PageIntro({kicker, title, children, className = ''}: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {kicker && (
        <p className="font-display text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-4">
          {kicker}
        </p>
      )}
      {title && (
        <h1 className="font-display text-4xl md:text-6xl uppercase leading-[0.95] text-ink mb-6">{title}</h1>
      )}
      {children}
    </div>
  )
}
