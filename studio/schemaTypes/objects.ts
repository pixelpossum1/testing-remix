import {defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Page title', type: 'string'}),
    defineField({name: 'description', title: 'Meta description', type: 'text', rows: 3}),
  ],
})

export const ctaLink = defineType({
  name: 'ctaLink',
  title: 'Call to action',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'href', title: 'Link', type: 'string'}),
  ],
})

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text block',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 4}),
  ],
})

export const statItem = defineType({
  name: 'statItem',
  title: 'Stat',
  type: 'object',
  fields: [
    defineField({name: 'stat', title: 'Value', type: 'string'}),
    defineField({name: 'label', title: 'Label', type: 'string'}),
  ],
})

export const screenshot = defineType({
  name: 'screenshot',
  title: 'Screenshot',
  type: 'object',
  fields: [
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'caption', title: 'Caption', type: 'string'}),
  ],
})

export const processStep = defineType({
  name: 'processStep',
  title: 'Process step',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'body', title: 'Body', type: 'text', rows: 4}),
  ],
})

export const pricingTier = defineType({
  name: 'pricingTier',
  title: 'Pricing tier',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'price', title: 'Price', type: 'string'}),
    defineField({name: 'suffix', title: 'Suffix', type: 'string', description: 'e.g. one-off, per month'}),
    defineField({name: 'body', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'features', title: 'Features', type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'isPopular', title: 'Mark as most popular', type: 'boolean'}),
  ],
})

export const faqItem = defineType({
  name: 'faqItem',
  title: 'FAQ',
  type: 'object',
  fields: [
    defineField({name: 'question', title: 'Question', type: 'string'}),
    defineField({name: 'answer', title: 'Answer', type: 'text', rows: 3}),
  ],
})

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'role', title: 'Role', type: 'string'}),
    defineField({name: 'photo', title: 'Photo', type: 'image', options: {hotspot: true}}),
  ],
})

export const portfolioPreviewItem = defineType({
  name: 'portfolioPreviewItem',
  title: 'Portfolio preview item',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'category', title: 'Category', type: 'string'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'project',
      title: 'Link to case study',
      type: 'reference',
      to: [{type: 'portfolioProject'}],
    }),
  ],
})
