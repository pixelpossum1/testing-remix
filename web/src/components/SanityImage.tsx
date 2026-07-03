import {urlFor} from '../lib/sanity'
import type {SanityImage} from '../lib/types'

type Props = {
  image?: SanityImage
  alt?: string
  className?: string
}

export function SanityImage({image, alt = '', className}: Props) {
  const src = urlFor(image)
  if (!src) return <div className={className} aria-hidden />
  return <img src={src} alt={alt} className={className} loading="lazy" />
}
