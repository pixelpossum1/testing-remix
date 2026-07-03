import {PageIntro} from '../components/PageIntro'
import {SanityImage} from '../components/SanityImage'
import {Seo} from '../components/Seo'
import type {AboutPage, SiteSettings} from '../lib/types'

type Props = {
  page: AboutPage | null
  settings: SiteSettings | null
}

export function AboutPageView({page, settings}: Props) {
  if (!page) return null
  const brand = settings?.brandName ?? 'Devil Digital'

  return (
    <>
      <Seo title={`${page.seo?.title ?? 'About'} | ${brand}`} description={page.seo?.description} />
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <PageIntro kicker={page.kicker} title={page.title}>
              <p className="text-xl leading-relaxed mb-6">{page.lead}</p>
              {page.bodyParagraphs?.map((p) => (
                <p key={p.slice(0, 24)} className="text-muted-foreground leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </PageIntro>
          </div>
          <div className="lg:col-span-6">
            <SanityImage image={page.studioImage} alt="" className="w-full aspect-[4/5] object-cover rounded-md" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro kicker={page.valuesKicker} title={page.valuesTitle} className="mb-12" />
          <div className="grid md:grid-cols-2 gap-8">
            {page.values?.map((value) => (
              <article key={value.title} className="bg-background border border-border rounded-md p-8">
                <h3 className="font-heading font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <PageIntro kicker={page.teamKicker} title={page.teamTitle} className="mb-12" />
          <div className="grid md:grid-cols-3 gap-10">
            {page.teamMembers?.map((member) => (
              <article key={member.name}>
                <SanityImage
                  image={member.photo}
                  alt={member.name ?? ''}
                  className="w-full aspect-[4/5] object-cover rounded-md mb-5"
                />
                <h3 className="font-heading font-bold text-xl">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
