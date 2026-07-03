import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type {SanityImageSource} from '@sanity/image-url/lib/types/types'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'
const apiVersion = '2025-01-01'

export const isSanityConfigured = Boolean(projectId)

function queryUrl(query: string, params: Record<string, unknown> = {}) {
  const search = new URLSearchParams()
  search.set('query', query)
  for (const [key, value] of Object.entries(params)) {
    search.set(`$${key}`, JSON.stringify(value))
  }

  if (import.meta.env.DEV && typeof window !== 'undefined') {
    return `${window.location.origin}/__sanity/v${apiVersion}/data/query/${dataset}?${search}`
  }

  return `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?${search}`
}

export async function fetchFromSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch(queryUrl(query, params))

  if (!response.ok) {
    let message = `Sanity request failed (${response.status})`
    try {
      const body = await response.json()
      if (body?.message) message = body.message
    } catch {
      // ignore parse errors
    }
    throw new Error(message)
  }

  const body = await response.json()
  return body.result as T
}

export const sanityClient = createClient({
  projectId: projectId || 'missing',
  dataset,
  apiVersion,
  useCdn: true,
})

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: SanityImageSource | undefined) {
  if (!source) return ''
  return builder.image(source).auto('format').url()
}
