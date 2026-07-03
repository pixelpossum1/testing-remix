import {Outlet} from 'react-router-dom'
import {Footer} from './components/Footer'
import {Header} from './components/Header'
import {useSiteData} from './hooks/useSiteData'

export function Layout() {
  const {data, loading, error} = useSiteData()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading site content…
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <h1 className="font-display text-3xl uppercase mb-4">Setup required</h1>
          <p className="text-muted-foreground leading-relaxed">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header settings={data.settings} />
      <main className="flex-1">
        <Outlet context={data} />
      </main>
      <Footer settings={data.settings} />
    </div>
  )
}
