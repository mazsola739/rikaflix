/** Local images live in `public/images/...` and are stored in the data as `images/...`. */
export const LOCAL_IMAGE_PATTERN = /^images\/[\w./-]+$/

/** Local posters and backdrops were JPGs before `yarn thumbs` turned them into WebP (older saved edits may still say .jpg). */
const LOCAL_JPG = /^(images\/(?:posters|posters-small|backdrops)\/[\w.-]+)\.jpe?g$/i

/**
 * Turns an image path from the API into something an <img> can load.
 * Absolute URLs pass through; local `images/...` paths are prefixed with the
 * app's base URL, so they keep working when the site is served from a
 * sub-path (e.g. GitHub Pages: `/rikaflix/images/...`).
 */
export const imageUrl = (path: string) => {
  if (!path) return ''
  if (/^(https?:|data:|blob:)/.test(path)) return path
  const local = path.replace(/^\//, '').replace(LOCAL_JPG, '$1.webp')
  return `${import.meta.env.BASE_URL}${local}`
}

/**
 * A small copy of a poster for places where it is shown tiny or blurred (the header rows):
 * local posters have a 185 px copy in `images/posters-small/` (`yarn thumbs`), TMDB URLs are asked for at w185.
 */
export const smallPosterUrl = (path: string) => {
  const small = path.replace(/^\/?images\/posters\//, 'images/posters-small/').replace(/(image\.tmdb\.org\/t\/p\/)[^/]+\//, '$1w185/')
  return imageUrl(small)
}

/**
 * The poster for a card or the detail page: the 500 px copy, and for local and TMDB posters also a 342 px one
 * in `srcSet`, which a card (325 px wide) loads on an ordinary screen. Other URLs (e.g. added by hand) as they are.
 */
export const posterSources = (path: string): { src: string; srcSet?: string } => {
  const local = path.match(/^\/?images\/posters\/([\w.-]+?)(?:\.(?:webp|jpe?g|png))?$/i)
  if (local) {
    const src = imageUrl(`images/posters/${local[1]}.webp`)
    return { src, srcSet: `${imageUrl(`images/posters-342/${local[1]}.webp`)} 342w, ${src} 500w` }
  }
  const tmdb = path.match(/^(https:\/\/image\.tmdb\.org\/t\/p\/)[^/]+\/(.+)$/)
  if (tmdb) {
    const src = `${tmdb[1]}w500/${tmdb[2]}`
    return { src, srcSet: `${tmdb[1]}w342/${tmdb[2]} 342w, ${src} 500w` }
  }
  return { src: imageUrl(path) }
}
