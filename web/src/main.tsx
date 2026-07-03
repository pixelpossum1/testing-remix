import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import {Layout} from './Layout'
import {
  AboutRoute,
  ContactRoute,
  HomeRoute,
  PortfolioDetailRoute,
  PortfolioRoute,
  PricingRoute,
} from './routes'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomeRoute />} />
          <Route path="about" element={<AboutRoute />} />
          <Route path="portfolio" element={<PortfolioRoute />} />
          <Route path="portfolio/:slug" element={<PortfolioDetailRoute />} />
          <Route path="pricing" element={<PricingRoute />} />
          <Route path="contact" element={<ContactRoute />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
