import {Link, Navigate, useParams} from 'react-router-dom'
import {SanityImage} from '../components/SanityImage'
import {Seo} from '../components/Seo'
import type {PortfolioProject, SiteSettings} from '../lib/types'

type Props = {
  projects: PortfolioProject[]
  settings: SiteSettings | null
}

export function PortfolioDetailPage({projects, settings}: Props) {
  const {slug} = useParams()
  const project = projects.find((p) => p.slug?.current === slug)
  const index = projects.findIndex((p) => p.slug?.current === slug)
  const prev = index > 0 ? projects[index - 1] : null
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null

  if (!project) return <Navigate to="/portfolio" replace />

  return (
    <>
      <Seo title={`${project.client} | ${settings?.brandName ?? 'Devil Digital'}`} description={project.tagline} />
      <section className="relative overflow-hidden bg-ink min-h-[62vh]">
        <SanityImage image={project.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-80" />
        <div className="relative z-10 max-w-container mx-auto px-container-x md:px-container-x-md py-24 md:py-32 text-ink-foreground">
          <Link to="/portfolio" className="text-sm uppercase tracking-wider text-ink-foreground/70 hover:text-primary mb-8 inline-block">
            ← Back to portfolio
          </Link>
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-ink-foreground/60 mb-4">{project.category}</p>
          <h1 className="font-display text-4xl md:text-6xl uppercase leading-[0.95] mb-4">{project.client}</h1>
          <p className="text-xl max-w-2xl text-ink-foreground/85">{project.tagline}</p>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="uppercase tracking-wider text-muted-foreground mb-1">Year</p>
            <p className="font-heading font-semibold">{project.year}</p>
          </div>
          <div>
            <p className="uppercase tracking-wider text-muted-foreground mb-1">Type</p>
            <p className="font-heading font-semibold">{project.category}</p>
          </div>
          <div>
            <p className="uppercase tracking-wider text-muted-foreground mb-1">Services</p>
            <p className="font-heading font-semibold">{project.services?.join(', ')}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl uppercase mb-4">The Challenge</h2>
            <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl uppercase mb-4">The Goal</h2>
            <p className="text-muted-foreground leading-relaxed">{project.goal}</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <h2 className="font-display text-3xl uppercase mb-10">Our Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {project.process?.map((step) => (
              <article key={step.title} className="bg-background border border-border rounded-md p-8">
                <h3 className="font-heading font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <h2 className="font-display text-3xl uppercase mb-10">In the Wild</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {project.screenshots?.map((shot) => (
              <figure key={shot.caption}>
                <SanityImage image={shot.image} alt={shot.caption ?? ''} className="w-full rounded-md border border-border" />
                <figcaption className="mt-3 text-sm text-muted-foreground">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ink text-ink-foreground">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <h2 className="font-display text-3xl uppercase mb-10">Outcomes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {project.outcomes?.map((outcome) => (
              <div key={outcome.label}>
                <p className="font-display text-4xl md:text-5xl text-primary mb-2">{outcome.stat}</p>
                <p className="text-ink-foreground/70">{outcome.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md flex justify-between gap-6">
          {prev ? (
            <Link to={`/portfolio/${prev.slug?.current}`} className="hover:text-primary">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/portfolio/${next.slug?.current}`} className="hover:text-primary text-right">
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>
    </>
  )
}
