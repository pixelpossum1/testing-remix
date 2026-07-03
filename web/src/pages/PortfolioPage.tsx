import {Link} from 'react-router-dom'
import {PageIntro} from '../components/PageIntro'
import {SanityImage} from '../components/SanityImage'
import {Seo} from '../components/Seo'
import type {PortfolioProject, SiteSettings} from '../lib/types'

type Props = {
  projects: PortfolioProject[]
  settings: SiteSettings | null
  title?: string
  description?: string
}

export function PortfolioPageView({
  projects,
  settings,
  title = 'Portfolio',
  description = 'A selection of recent web design projects by Devil Digital for cafes, studios, services and shops around Tasmania.',
}: Props) {
  const brand = settings?.brandName ?? 'Devil Digital'

  return (
    <>
      <Seo title={`${title} | ${brand}`} description={description} />
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro
            kicker="PORTFOLIO"
            title="A small batch of recent work."
            className="mb-14"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              We do not churn out templates. Every site listed below was scoped, designed and built end-to-end for the
              business it serves.
            </p>
          </PageIntro>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {projects.map((project) => (
              <Link
                key={project._id}
                to={`/portfolio/${project.slug?.current}`}
                className={`group block ${project.isLarge ? 'md:col-span-2' : 'md:col-span-1'}`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted rounded-md mb-5 relative">
                  <SanityImage
                    image={project.listImage}
                    alt={project.title ?? ''}
                    className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-[1.04]"
                  />
                </div>
                <p className="font-display text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                  {project.category}
                </p>
                <h3 className="font-heading font-bold text-xl md:text-2xl text-ink group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
