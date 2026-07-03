import {Link} from 'react-router-dom'
import {CtaSection} from '../components/CtaSection'
import {SanityImage} from '../components/SanityImage'
import {Seo} from '../components/Seo'
import type {HomePage, SiteSettings} from '../lib/types'

type Props = {
  page: HomePage | null
  settings: SiteSettings | null
}

export function HomePageView({page, settings}: Props) {
  if (!page) return null
  const brand = settings?.brandName ?? 'Devil Digital'

  return (
    <>
      <Seo title={`${page.seo?.title ?? 'Home'} | ${brand}`} description={page.seo?.description} />
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:min-h-[720px]">
        <div className="lg:col-span-5 bg-primary text-primary-foreground px-container-x md:px-container-x-md py-16 lg:py-24 flex flex-col justify-center">
          <p className="font-display text-[11px] uppercase tracking-[0.22em] mb-6 opacity-80">{page.heroKicker}</p>
          <h1 className="font-display text-[44px] md:text-[72px] lg:text-[88px] uppercase leading-[0.92] mb-8">
            {page.heroTitleLines?.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < (page.heroTitleLines?.length ?? 0) - 1 ? '' : '.'}
              </span>
            ))}
          </h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-md mb-10 opacity-90">{page.heroBody}</p>
          <div className="flex flex-wrap gap-4">
            {page.heroCtaPrimary?.href && (
              <Link
                to={page.heroCtaPrimary.href}
                className="inline-flex bg-ink text-ink-foreground font-heading font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-sm hover:bg-background hover:text-ink transition-colors"
              >
                {page.heroCtaPrimary.label}
              </Link>
            )}
            {page.heroCtaSecondary?.href && (
              <Link
                to={page.heroCtaSecondary.href}
                className="inline-flex border border-ink font-heading font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-sm hover:bg-ink hover:text-ink-foreground transition-colors"
              >
                {page.heroCtaSecondary.label}
              </Link>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 relative min-h-[320px]">
          <SanityImage image={page.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro kicker={page.whatKicker} title={page.whatTitle} body={page.whatBody} />
          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {page.whatCards?.map((card) => (
              <article key={card.title} className="border border-border rounded-md p-8 bg-surface">
                <SanityImage image={page.whatIcon} alt="" className="w-10 h-10 mb-6" />
                <h3 className="font-heading font-bold text-xl mb-3">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                {page.portfolioPreviewKicker}
              </p>
              <h2 className="font-display text-3xl md:text-5xl uppercase">{page.portfolioPreviewTitle}</h2>
            </div>
            <Link to="/portfolio" className="font-heading font-bold text-sm uppercase tracking-wider text-ink hover:text-primary">
              {page.portfolioPreviewCta} →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {page.portfolioPreviewItems?.map((item) => (
              <article key={item.title}>
                <div className="aspect-[4/3] overflow-hidden rounded-md mb-4 bg-background">
                  <SanityImage image={item.image} alt={item.title ?? ''} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{item.category}</p>
                <h3 className="font-heading font-bold text-xl">{item.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={page.ctaTitle} body={page.ctaBody} button={page.ctaButton} />
    </>
  )
}

function PageIntro({kicker, title, body}: {kicker?: string; title?: string; body?: string}) {
  return (
    <div className="max-w-2xl">
      {kicker && (
        <p className="font-display text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-4">{kicker}</p>
      )}
      {title && <h2 className="font-display text-3xl md:text-5xl uppercase leading-tight mb-5">{title}</h2>}
      {body && <p className="text-lg text-muted-foreground leading-relaxed">{body}</p>}
    </div>
  )
}
