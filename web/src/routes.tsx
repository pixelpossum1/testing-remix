import {useOutletContext} from 'react-router-dom'
import {AboutPageView} from './pages/AboutPage'
import {ContactPageView} from './pages/ContactPage'
import {HomePageView} from './pages/HomePage'
import {PortfolioDetailPage} from './pages/PortfolioDetailPage'
import {PortfolioPageView} from './pages/PortfolioPage'
import {PricingPageView} from './pages/PricingPage'
import type {SiteData} from './lib/types'

export function useSiteContext() {
  return useOutletContext<SiteData>()
}

export function HomeRoute() {
  const data = useSiteContext()
  return <HomePageView page={data.home} settings={data.settings} />
}

export function AboutRoute() {
  const data = useSiteContext()
  return <AboutPageView page={data.about} settings={data.settings} />
}

export function PortfolioRoute() {
  const data = useSiteContext()
  return <PortfolioPageView projects={data.portfolio} settings={data.settings} />
}

export function PortfolioDetailRoute() {
  const data = useSiteContext()
  return <PortfolioDetailPage projects={data.portfolio} settings={data.settings} />
}

export function PricingRoute() {
  const data = useSiteContext()
  return <PricingPageView page={data.pricing} settings={data.settings} />
}

export function ContactRoute() {
  const data = useSiteContext()
  return <ContactPageView page={data.contact} settings={data.settings} />
}
