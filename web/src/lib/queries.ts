import type {SiteData} from './types'

export const siteQuery = `{
  "settings": *[_type == "siteSettings"][0],
  "home": *[_type == "homePage"][0],
  "about": *[_type == "aboutPage"][0],
  "pricing": *[_type == "pricingPage"][0],
  "contact": *[_type == "contactPage"][0],
  "portfolio": *[_type == "portfolioProject"] | order(sortOrder asc) {
    _id, title, slug, client, category, year, services, tagline,
    listImage, isLarge, heroImage, challenge, goal, process, outcomes, screenshots, sortOrder
  }
}`

export const portfolioBySlugQuery = `*[_type == "portfolioProject" && slug.current == $slug][0] {
  _id, title, slug, client, category, year, services, tagline,
  listImage, isLarge, heroImage, challenge, goal, process, outcomes, screenshots, sortOrder
}`

export const emptySiteData: SiteData = {
  settings: null,
  home: null,
  about: null,
  pricing: null,
  contact: null,
  portfolio: [],
}
