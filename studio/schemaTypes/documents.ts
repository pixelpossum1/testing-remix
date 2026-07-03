import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'brandName', title: 'Brand name', type: 'string'}),
    defineField({name: 'wordmarkPart1', title: 'Wordmark line 1', type: 'string'}),
    defineField({name: 'wordmarkPart2', title: 'Wordmark line 2', type: 'string'}),
    defineField({name: 'favicon', title: 'Favicon', type: 'image'}),
    defineField({name: 'footerTagline', title: 'Footer tagline', type: 'text', rows: 2}),
    defineField({name: 'footerAcknowledgement', title: 'Acknowledgement of country', type: 'text', rows: 2}),
    defineField({name: 'contactEmail', title: 'Contact email', type: 'string'}),
    defineField({name: 'contactPhone', title: 'Contact phone', type: 'string'}),
    defineField({name: 'contactStudio', title: 'Studio address', type: 'string'}),
    defineField({name: 'contactHours', title: 'Business hours', type: 'string'}),
    defineField({
      name: 'contactFormEndpoint',
      title: 'Contact form endpoint',
      type: 'url',
      description: 'Formspree or similar POST endpoint for contact submissions',
    }),
  ],
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
    defineField({name: 'heroKicker', title: 'Hero kicker', type: 'string'}),
    defineField({name: 'heroTitleLines', title: 'Hero title lines', type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'heroBody', title: 'Hero body', type: 'text', rows: 4}),
    defineField({name: 'heroImage', title: 'Hero image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'heroCtaPrimary', title: 'Primary CTA', type: 'ctaLink'}),
    defineField({name: 'heroCtaSecondary', title: 'Secondary CTA', type: 'ctaLink'}),
    defineField({name: 'whatKicker', title: 'What we do kicker', type: 'string'}),
    defineField({name: 'whatTitle', title: 'What we do title', type: 'string'}),
    defineField({name: 'whatBody', title: 'What we do body', type: 'text', rows: 3}),
    defineField({name: 'whatCards', title: 'Service cards', type: 'array', of: [{type: 'textBlock'}]}),
    defineField({name: 'whatIcon', title: 'Service icon', type: 'image'}),
    defineField({name: 'portfolioPreviewKicker', title: 'Portfolio preview kicker', type: 'string'}),
    defineField({name: 'portfolioPreviewTitle', title: 'Portfolio preview title', type: 'string'}),
    defineField({name: 'portfolioPreviewCta', title: 'Portfolio preview CTA label', type: 'string'}),
    defineField({
      name: 'portfolioPreviewItems',
      title: 'Portfolio preview items',
      type: 'array',
      of: [{type: 'portfolioPreviewItem'}],
    }),
    defineField({name: 'ctaTitle', title: 'Bottom CTA title', type: 'string'}),
    defineField({name: 'ctaBody', title: 'Bottom CTA body', type: 'text', rows: 3}),
    defineField({name: 'ctaButton', title: 'Bottom CTA button', type: 'ctaLink'}),
  ],
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
    defineField({name: 'kicker', title: 'Kicker', type: 'string'}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'lead', title: 'Lead paragraph', type: 'text', rows: 3}),
    defineField({name: 'bodyParagraphs', title: 'Body paragraphs', type: 'array', of: [{type: 'text'}]}),
    defineField({name: 'studioImage', title: 'Studio image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'valuesKicker', title: 'Values kicker', type: 'string'}),
    defineField({name: 'valuesTitle', title: 'Values title', type: 'string'}),
    defineField({name: 'values', title: 'Values', type: 'array', of: [{type: 'textBlock'}]}),
    defineField({name: 'teamKicker', title: 'Team kicker', type: 'string'}),
    defineField({name: 'teamTitle', title: 'Team title', type: 'string'}),
    defineField({name: 'teamMembers', title: 'Team members', type: 'array', of: [{type: 'teamMember'}]}),
  ],
})

export const pricingPage = defineType({
  name: 'pricingPage',
  title: 'Pricing page',
  type: 'document',
  fields: [
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
    defineField({name: 'kicker', title: 'Kicker', type: 'string'}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'body', title: 'Intro body', type: 'text', rows: 3}),
    defineField({name: 'tiers', title: 'Pricing tiers', type: 'array', of: [{type: 'pricingTier'}]}),
    defineField({name: 'faqKicker', title: 'FAQ kicker', type: 'string'}),
    defineField({name: 'faqTitle', title: 'FAQ title', type: 'string'}),
    defineField({name: 'faqs', title: 'FAQs', type: 'array', of: [{type: 'faqItem'}]}),
  ],
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  fields: [
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
    defineField({name: 'kicker', title: 'Kicker', type: 'string'}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'body', title: 'Intro body', type: 'text', rows: 3}),
    defineField({name: 'mapImage', title: 'Map image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'submitLabel', title: 'Submit button label', type: 'string'}),
    defineField({name: 'successTitle', title: 'Success title', type: 'string'}),
    defineField({name: 'successBody', title: 'Success message', type: 'text', rows: 2}),
    defineField({name: 'errorMessage', title: 'Error message', type: 'string'}),
  ],
})

export const portfolioProject = defineType({
  name: 'portfolioProject',
  title: 'Portfolio project',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
    }),
    defineField({name: 'client', title: 'Client', type: 'string'}),
    defineField({name: 'category', title: 'Category', type: 'string'}),
    defineField({name: 'year', title: 'Year', type: 'string'}),
    defineField({name: 'services', title: 'Services', type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'tagline', title: 'Tagline', type: 'text', rows: 2}),
    defineField({name: 'listImage', title: 'Portfolio grid image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'isLarge', title: 'Large grid tile', type: 'boolean', initialValue: false}),
    defineField({name: 'heroImage', title: 'Hero image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'challenge', title: 'Challenge', type: 'text', rows: 4}),
    defineField({name: 'goal', title: 'Goal', type: 'text', rows: 4}),
    defineField({name: 'process', title: 'Process steps', type: 'array', of: [{type: 'processStep'}]}),
    defineField({name: 'outcomes', title: 'Outcomes', type: 'array', of: [{type: 'statItem'}]}),
    defineField({name: 'screenshots', title: 'Screenshots', type: 'array', of: [{type: 'screenshot'}]}),
    defineField({name: 'sortOrder', title: 'Sort order', type: 'number'}),
  ],
  orderings: [
    {title: 'Sort order', name: 'sortOrderAsc', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
})
