import {createClient} from '@sanity/client'
import {readFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '../..')

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  console.error(
    'Set SANITY_STUDIO_PROJECT_ID and SANITY_API_TOKEN before running seed.\n' +
      'Create a project at https://www.sanity.io/manage and generate a token with Editor access.',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2025-01-01',
  useCdn: false,
})

const content = JSON.parse(readFileSync(join(root, 'extracted-content.json'), 'utf8'))
const imageMap = JSON.parse(readFileSync(join(root, 'extracted-image-map.json'), 'utf8'))
const portfolio = JSON.parse(readFileSync(join(root, 'extracted-portfolio.json'), 'utf8'))

const imageCache = new Map()

async function uploadImage(url, filename) {
  if (imageCache.has(url)) return imageCache.get(url)

  const response = await fetch(url)
  if (!response.ok) throw new Error(`Failed to fetch image: ${url}`)

  const buffer = Buffer.from(await response.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, {filename})
  const image = {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
  }
  imageCache.set(url, image)
  return image
}

function c(key) {
  return content[key] ?? ''
}

const portfolioListMeta = [
  {slug: 'battery-point-cafe', titleKey: 'portfolio.item.1.title', catKey: 'portfolio.item.1.category', imgKey: 'portfolio.item.1', large: true},
  {slug: 'pinpoint-architecture', titleKey: 'portfolio.item.2.title', catKey: 'portfolio.item.2.category', imgKey: 'portfolio.item.2', large: false},
  {slug: 'wild-coast-tours', titleKey: 'portfolio.item.3.title', catKey: 'portfolio.item.3.category', imgKey: 'portfolio.item.3', large: false},
  {slug: 'bruny-cellar-door', titleKey: 'portfolio.item.4.title', catKey: 'portfolio.item.4.category', imgKey: 'portfolio.item.4', large: true},
  {slug: 'long-pine-yoga', titleKey: 'portfolio.item.5.title', catKey: 'portfolio.item.5.category', imgKey: 'portfolio.item.5', large: false},
  {slug: 'north-hobart-dental', titleKey: 'portfolio.item.6.title', catKey: 'portfolio.item.6.category', imgKey: 'portfolio.item.6', large: false},
]

async function seed() {
  console.log('Uploading images from Remixer CDN to Sanity...')
  for (const [key, url] of Object.entries(imageMap)) {
    const filename = `${key.replace(/[^a-z0-9.-]+/gi, '-')}.jpg`
    await uploadImage(url, filename)
    console.log(`  uploaded ${key}`)
  }

  const projectRefs = {}

  console.log('Creating portfolio projects...')
  for (let i = 0; i < portfolio.length; i++) {
    const item = portfolio[i]
    const meta = portfolioListMeta.find((m) => m.slug === item.slug)
    const doc = {
      _id: `portfolioProject-${item.slug}`,
      _type: 'portfolioProject',
      title: meta ? c(meta.titleKey) : item.client,
      slug: {current: item.slug},
      client: item.client,
      category: item.category,
      year: item.year,
      services: item.services,
      tagline: item.tagline,
      challenge: item.challenge,
      goal: item.goal,
      process: item.process,
      outcomes: item.outcomes,
      isLarge: meta?.large ?? false,
      sortOrder: i + 1,
      listImage: imageCache.get(imageMap[meta?.imgKey ?? '']),
      heroImage: imageCache.get(imageMap[item.heroImgKey ?? '']),
      screenshots: item.screenshots.map((shot) => ({
        _type: 'screenshot',
        caption: shot.caption,
        image: imageCache.get(imageMap[shot.imgKey]),
      })),
    }
    await client.createOrReplace(doc)
    projectRefs[item.slug] = doc._id
    console.log(`  ${item.slug}`)
  }

  console.log('Creating singleton documents...')
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    brandName: c('brand.name'),
    wordmarkPart1: c('brand.wordmark.1'),
    wordmarkPart2: c('brand.wordmark.2'),
    favicon: await uploadImage(
      'https://images.remixer.ai/ai/2542133/logo/bold-geometric-yellow-dot-cluster-symbol',
      'favicon.jpg',
    ),
    footerTagline: c('footer.tagline'),
    footerAcknowledgement: c('footer.acknowledgement'),
    contactEmail: 'hello@devildigital.com.au',
    contactPhone: '(03) 6234 0000',
    contactStudio: c('contact.info.studio.value'),
    contactHours: c('contact.info.hours.value'),
  })

  await client.createOrReplace({
    _id: 'homePage',
    _type: 'homePage',
    seo: {title: c('meta.home.title'), description: c('meta.home.description')},
    heroKicker: c('hero.kicker'),
    heroTitleLines: [c('hero.title.1'), c('hero.title.2'), c('hero.title.3')],
    heroBody: c('hero.body'),
    heroImage: imageCache.get(imageMap['hero.landscape']),
    heroCtaPrimary: {label: c('hero.cta.primary'), href: '/pricing'},
    heroCtaSecondary: {label: c('hero.cta.secondary'), href: '/portfolio'},
    whatKicker: c('what.kicker'),
    whatTitle: c('what.title'),
    whatBody: c('what.body'),
    whatIcon: imageCache.get(imageMap['what.icon']),
    whatCards: [1, 2, 3].map((n) => ({
      _type: 'textBlock',
      title: c(`what.card.${n}.title`),
      body: c(`what.card.${n}.body`),
    })),
    portfolioPreviewKicker: c('portfoliopreview.kicker'),
    portfolioPreviewTitle: c('portfoliopreview.title'),
    portfolioPreviewCta: c('portfoliopreview.cta'),
    portfolioPreviewItems: [1, 2, 3].map((n) => ({
      _type: 'portfolioPreviewItem',
      title: c(`portfoliopreview.item.${n}.title`),
      category: c(`portfoliopreview.item.${n}.category`),
      image: imageCache.get(imageMap[`portfolio.preview.${n}`]),
    })),
    ctaTitle: c('cta.title'),
    ctaBody: c('cta.body'),
    ctaButton: {label: c('cta.button'), href: '/contact'},
  })

  await client.createOrReplace({
    _id: 'aboutPage',
    _type: 'aboutPage',
    seo: {title: c('meta.about.title'), description: c('meta.about.description')},
    kicker: c('about.kicker'),
    title: c('about.title'),
    lead: c('about.lead'),
    bodyParagraphs: [c('about.body.1'), c('about.body.2')],
    studioImage: imageCache.get(imageMap['about.studio']),
    valuesKicker: c('values.kicker'),
    valuesTitle: c('values.title'),
    values: [1, 2, 3, 4].map((n) => ({
      _type: 'textBlock',
      title: c(`values.item.${n}.title`),
      body: c(`values.item.${n}.body`),
    })),
    teamKicker: c('team.kicker'),
    teamTitle: c('team.title'),
    teamMembers: [1, 2, 3].map((n) => ({
      _type: 'teamMember',
      name: c(`team.member.${n}.name`),
      role: c(`team.member.${n}.role`),
      photo: imageCache.get(imageMap[`about.team.${n}`]),
    })),
  })

  await client.createOrReplace({
    _id: 'pricingPage',
    _type: 'pricingPage',
    seo: {title: c('meta.pricing.title'), description: c('meta.pricing.description')},
    kicker: c('pricing.kicker'),
    title: c('pricing.title'),
    body: c('pricing.body'),
    tiers: [1, 2, 3].map((n) => ({
      _type: 'pricingTier',
      name: c(`pricing.tier.${n}.name`),
      price: c(`pricing.tier.${n}.price`),
      suffix: c(`pricing.tier.${n}.suffix`),
      body: c(`pricing.tier.${n}.body`),
      features: [1, 2, 3, 4, 5]
        .map((f) => c(`pricing.tier.${n}.feature.${f}`))
        .filter(Boolean),
      isPopular: n === 2,
    })),
    faqKicker: c('pricing.faq.kicker'),
    faqTitle: c('pricing.faq.title'),
    faqs: [1, 2, 3, 4].map((n) => ({
      _type: 'faqItem',
      question: c(`pricing.faq.${n}.q`),
      answer: c(`pricing.faq.${n}.a`),
    })),
  })

  await client.createOrReplace({
    _id: 'contactPage',
    _type: 'contactPage',
    seo: {title: c('meta.contact.title'), description: c('meta.contact.description')},
    kicker: c('contact.kicker'),
    title: c('contact.title'),
    body: c('contact.body'),
    mapImage: imageCache.get(imageMap['contact.map']),
    submitLabel: c('contact.form.submit'),
    successTitle: c('contact.form.success.title'),
    successBody: c('contact.form.success.body'),
    errorMessage: c('contact.form.error'),
  })

  console.log('Seed complete.')
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
