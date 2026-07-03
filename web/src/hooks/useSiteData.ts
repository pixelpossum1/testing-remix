import {useEffect, useState} from 'react'
import {fetchFromSanity, isSanityConfigured} from '../lib/sanity'
import {emptySiteData, siteQuery} from '../lib/queries'
import type {SiteData} from '../lib/types'

export function useSiteData() {
  const [data, setData] = useState<SiteData>(emptySiteData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isSanityConfigured) {
      setError(
        'Sanity is not configured. Copy web/.env.example to web/.env.local and set VITE_SANITY_PROJECT_ID.',
      )
      setLoading(false)
      return
    }

    fetchFromSanity<SiteData>(siteQuery)
      .then((result) => {
        setData(result)
        setLoading(false)
      })
      .catch((err: Error) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return {data, loading, error}
}
