/** Local images live in `public/images/...` and are stored in the data as `images/...`. */
export const LOCAL_IMAGE_PATTERN = /^images\/[\w./-]+$/

/**
 * Turns an image path from the API into something an <img> can load.
 * Absolute URLs pass through; local `images/...` paths are prefixed with the
 * app's base URL, so they keep working when the site is served from a
 * sub-path (e.g. GitHub Pages: `/rikaflix/images/...`).
 */
export const imageUrl = (path: string) => {
  if (!path) return ''
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

/**
 * A small copy of a poster for places where it is shown tiny or blurred (the header rows):
 * local posters have a 185 px copy in `images/posters-small/` (`yarn thumbs`), TMDB URLs are asked for at w185.
 */
export const smallPosterUrl = (path: string) => {
  const small = path.replace(/^\/?images\/posters\//, 'images/posters-small/').replace(/(image\.tmdb\.org\/t\/p\/)[^/]+\//, '$1w185/')
  return imageUrl(small)
}
