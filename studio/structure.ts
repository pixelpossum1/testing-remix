import type {StructureResolver} from 'sanity/structure'

const singletonTypes = new Set([
  'siteSettings',
  'homePage',
  'aboutPage',
  'pricingPage',
  'contactPage',
])

const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site settings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      S.listItem().title('Home page').child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem().title('About page').child(S.document().schemaType('aboutPage').documentId('aboutPage')),
      S.listItem().title('Pricing page').child(S.document().schemaType('pricingPage').documentId('pricingPage')),
      S.listItem().title('Contact page').child(S.document().schemaType('contactPage').documentId('contactPage')),
      S.divider(),
      S.documentTypeListItem('portfolioProject').title('Portfolio projects'),
    ])

export {singletonTypes, singletonActions}
