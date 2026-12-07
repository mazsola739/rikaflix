import { Show } from 'types'
import { LogoTileVariant } from './Row.types'

/** One logo tile starts each group of posters. */
export const LOGO_TILES: LogoTileVariant[] = ['red', 'redStripes', 'colorStripes', 'white', 'black']

/** Posters after each logo tile. */
export const POSTERS_PER_TILE = 8

/** Width of a logo tile or a poster in the row, in px. */
export const TILE_WIDTH = 132

/** Width of one copy of a row: 5 × (1 logo tile + 8 posters) × 132 px = 5940 px. */
export const ROW_WIDTH = LOGO_TILES.length * (1 + POSTERS_PER_TILE) * TILE_WIDTH

export const getAllPosters = (shows: Show[]) => shows.map(media => media.poster_path)

/**
 * Always exactly `numberOfPosters` posters, so every row has the same width.
 * Different ones while there are enough; with a very small list they repeat.
 */
export const getRandomPoster = (allPosters: string[], numberOfPosters: number) => {
  const pool = [...new Set(allPosters.filter(Boolean))]
  if (!pool.length) return []
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return Array.from({ length: numberOfPosters }, (_, i) => pool[i % pool.length])
}

/** The posters of one header row: a group of posters after each logo tile. */
export const pickRowPosters = (allPosters: string[]) => LOGO_TILES.map(() => getRandomPoster(allPosters, POSTERS_PER_TILE))
