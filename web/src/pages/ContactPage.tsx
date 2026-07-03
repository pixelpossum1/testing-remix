import {FormEvent, useState} from 'react'
import {PageIntro} from '../components/PageIntro'
import {SanityImage} from '../components/SanityImage'
import {Seo} from '../components/Seo'
import type {ContactPage, SiteSettings} from '../lib/types'

type Props = {
  page: ContactPage | null
  settings: SiteSettings | null
}

export function ContactPageView({page, settings}: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  if (!page) return null
  const brand = settings?.brandName ?? 'Devil Digital'
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || settings?.contactFormEndpoint

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (!endpoint) {
      const subject = encodeURIComponent(`Enquiry from ${data.get('name')}`)
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nBusiness: ${data.get('business')}\nBudget: ${data.get('budget')}\n\n${data.get('message')}`,
      )
      window.location.href = `mailto:${settings?.contactEmail ?? 'hello@devildigital.com.au'}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })
      if (!response.ok) throw new Error('Request failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Seo title={`${page.seo?.title ?? 'Contact'} | ${brand}`} description={page.seo?.description} />
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <PageIntro kicker={page.kicker} title={page.title}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">{page.body}</p>
            </PageIntro>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="uppercase tracking-wider text-muted-foreground mb-1">Email</dt>
                <dd>{settings?.contactEmail}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-muted-foreground mb-1">Phone</dt>
                <dd>{settings?.contactPhone}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-muted-foreground mb-1">Studio</dt>
                <dd>{settings?.contactStudio}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-muted-foreground mb-1">Hours</dt>
                <dd>{settings?.contactHours}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="border border-border rounded-md p-10 bg-surface">
                <h2 className="font-heading font-bold text-2xl mb-3">{page.successTitle}</h2>
                <p className="text-muted-foreground">{page.successBody}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 border border-border rounded-md p-8 bg-surface">
                <input required name="name" placeholder="Your name" className="border border-border rounded-sm px-4 py-3 bg-background" />
                <input required type="email" name="email" placeholder="Email address" className="border border-border rounded-sm px-4 py-3 bg-background" />
                <input name="business" placeholder="Business name" className="border border-border rounded-sm px-4 py-3 bg-background" />
                <select name="budget" defaultValue="" className="border border-border rounded-sm px-4 py-3 bg-background">
                  <option value="" disabled>
                    Select a budget range
                  </option>
                  <option>Under $3,000</option>
                  <option>$3,000 – $6,000</option>
                  <option>$6,000 – $12,000</option>
                  <option>$12,000+</option>
                </select>
                <textarea required name="message" rows={6} placeholder="Tell us about the project" className="border border-border rounded-sm px-4 py-3 bg-background resize-y" />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="justify-self-start bg-ink text-ink-foreground font-heading font-bold text-sm uppercase tracking-wider px-8 py-3.5 rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : page.submitLabel}
                </button>
                {status === 'error' && <p className="text-sm text-red-700">{page.errorMessage}</p>}
                {!endpoint && (
                  <p className="text-sm text-muted-foreground">
                    No form endpoint configured — submissions will open your email client. Add VITE_CONTACT_FORM_ENDPOINT for hosted form handling.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-container mx-auto px-container-x md:px-container-x-md">
          <SanityImage image={page.mapImage} alt="" className="w-full aspect-[16/7] object-cover rounded-md" />
        </div>
      </section>
    </>
  )
}
