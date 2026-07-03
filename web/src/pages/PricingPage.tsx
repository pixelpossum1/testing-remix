import {Link} from 'react-router-dom'
import {PageIntro} from '../components/PageIntro'
import {Seo} from '../components/Seo'
import type {PricingPage, SiteSettings} from '../lib/types'

type Props = {
  page: PricingPage | null
  settings: SiteSettings | null
}

export function PricingPageView({page, settings}: Props) {
  if (!page) return null
  const brand = settings?.brandName ?? 'Devil Digital'

  return (
    <>
      <Seo title={`${page.seo?.title ?? 'Pricing'} | ${brand}`} description={page.seo?.description} />
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro kicker={page.kicker} title={page.title} className="mb-14">
            <p className="text-lg text-muted-foreground leading-relaxed">{page.body}</p>
          </PageIntro>
          <div className="grid lg:grid-cols-3 gap-8">
            {page.tiers?.map((tier) => (
              <article
                key={tier.name}
                className={`border rounded-md p-8 flex flex-col ${tier.isPopular ? 'border-ink bg-ink text-ink-foreground' : 'border-border bg-surface'}`}
              >
                {tier.isPopular && (
                  <p className="font-display text-[10px] uppercase tracking-[0.24em] text-primary mb-4">Most popular</p>
                )}
                <h3 className="font-heading font-bold text-2xl mb-2">{tier.name}</h3>
                <p className="font-display text-4xl mb-1">
                  {tier.price}
                  <span className="text-base font-sans font-normal opacity-70 ml-2">{tier.suffix}</span>
                </p>
                <p className={`leading-relaxed mb-8 ${tier.isPopular ? 'text-ink-foreground/80' : 'text-muted-foreground'}`}>
                  {tier.body}
                </p>
                <ul className="space-y-3 mb-10 flex-grow">
                  {tier.features?.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`inline-flex justify-center font-heading font-bold text-sm uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors ${
                    tier.isPopular
                      ? 'bg-primary text-primary-foreground hover:bg-background hover:text-ink'
                      : 'bg-ink text-ink-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  Start this package
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro kicker={page.faqKicker} title={page.faqTitle} className="mb-10" />
          <div className="grid md:grid-cols-2 gap-8">
            {page.faqs?.map((faq) => (
              <article key={faq.question} className="bg-background border border-border rounded-md p-8">
                <h3 className="font-heading font-bold text-lg mb-3">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
