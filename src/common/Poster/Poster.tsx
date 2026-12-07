import { fallback } from 'assets'
import { SyntheticEvent } from 'react'
import { posterSources } from 'utils'
import { PosterImage } from './Poster.styles'
import { PosterProps } from './Poster.types'

/** A card is 325 px wide, or the width of the screen minus its margins on a phone. */
const SIZES = '(max-width: 720px) calc(100vw - 32px), 325px'

/** Shows the placeholder picture when a poster can't be loaded (e.g. a broken link added by hand). */
const showFallback = (event: SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget
  if (image.src.endsWith(fallback)) return
  image.removeAttribute('srcset')
  image.src = fallback
}

export const Poster = ({ data, title, eager = false }: PosterProps) => {
  const { src, srcSet } = posterSources(data)

  return (
    <PosterImage
      src={src || fallback}
      srcSet={srcSet}
      sizes={srcSet ? SIZES : undefined}
      alt={`${title} cover image`}
      width="325"
      height="460"
      // Cards further down load when they are scrolled near; the detail page's poster right away.
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={showFallback}
    />
  )
}
