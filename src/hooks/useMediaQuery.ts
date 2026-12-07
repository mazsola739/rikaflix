import { useSyncExternalStore } from 'react'

/** True while the media query matches (false where there is no matchMedia, as in the tests). */
export const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    onChange => {
      if (typeof window.matchMedia !== 'function') return () => undefined
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => typeof window.matchMedia === 'function' && window.matchMedia(query).matches,
    () => false
  )
