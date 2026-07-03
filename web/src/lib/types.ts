export type SanityImage = {
  asset?: {_ref?: string}
}

export type CtaLink = {label?: string; href?: string}
export type TextBlock = {_key?: string; title?: string; body?: string}
export type StatItem = {_key?: string; stat?: string; label?: string}
export type ProcessStep = {_key?: string; title?: string; body?: string}
export type Screenshot = {_key?: string; caption?: string; image?: SanityImage}
export type PricingTier = {
  _key?: string
  name?: string
  price?: string
  suffix?: string
  body?: string
  features?: string[]
  isPopular?: boolean
}
export type FaqItem = {_key?: string; question?: string; answer?: string}
export type TeamMember = {_key?: string; name?: string; role?: string; photo?: SanityImage}
export type PortfolioPreviewItem = {
  _key?: string
  title?: string
  category?: string
  image?: SanityImage
  project?: {_ref: string}
}
export type Seo = {title?: string; description?: string}

export type SiteSettings = {
  brandName?: string
  wordmarkPart1?: string
  wordmarkPart2?: string
  favicon?: SanityImage
  footerTagline?: string
  footerAcknowledgement?: string
  contactEmail?: string
  contactPhone?: string
  contactStudio?: string
  contactHours?: string
  contactFormEndpoint?: string
}

export type HomePage = {
  seo?: Seo
  heroKicker?: string
  heroTitleLines?: string[]
  heroBody?: string
  heroImage?: SanityImage
  heroCtaPrimary?: CtaLink
  heroCtaSecondary?: CtaLink
  whatKicker?: string
  whatTitle?: string
  whatBody?: string
  whatIcon?: SanityImage
  whatCards?: TextBlock[]
  portfolioPreviewKicker?: string
  portfolioPreviewTitle?: string
  portfolioPreviewCta?: string
  portfolioPreviewItems?: PortfolioPreviewItem[]
  ctaTitle?: string
  ctaBody?: string
  ctaButton?: CtaLink
}

export type AboutPage = {
  seo?: Seo
  kicker?: string
  title?: string
  lead?: string
  bodyParagraphs?: string[]
  studioImage?: SanityImage
  valuesKicker?: string
  valuesTitle?: string
  values?: TextBlock[]
  teamKicker?: string
  teamTitle?: string
  teamMembers?: TeamMember[]
}

export type PricingPage = {
  seo?: Seo
  kicker?: string
  title?: string
  body?: string
  tiers?: PricingTier[]
  faqKicker?: string
  faqTitle?: string
  faqs?: FaqItem[]
}

export type ContactPage = {
  seo?: Seo
  kicker?: string
  title?: string
  body?: string
  mapImage?: SanityImage
  submitLabel?: string
  successTitle?: string
  successBody?: string
  errorMessage?: string
}

export type PortfolioProject = {
  _id: string
  title?: string
  slug?: {current?: string}
  client?: string
  category?: string
  year?: string
  services?: string[]
  tagline?: string
  listImage?: SanityImage
  isLarge?: boolean
  heroImage?: SanityImage
  challenge?: string
  goal?: string
  process?: ProcessStep[]
  outcomes?: StatItem[]
  screenshots?: Screenshot[]
  sortOrder?: number
}

export type SiteData = {
  settings: SiteSettings | null
  home: HomePage | null
  about: AboutPage | null
  pricing: PricingPage | null
  contact: ContactPage | null
  portfolio: PortfolioProject[]
}
