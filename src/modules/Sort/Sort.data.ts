import { SortMenuItem, SortLabel } from './Sort.types'

/** The three ways to sort, each with the direction it starts in: newest, best rated, A to Z. */
export const menuItems: SortMenuItem[] = [
  { label: 'Release date', type: 'numeric', defaultOrder: 'desc' },
  { label: 'Rating', type: 'numeric', defaultOrder: 'desc' },
  { label: 'Title', type: 'alphabetical', defaultOrder: 'asc' }
]

export const DEFAULT_SORT_OPTION: SortLabel = 'Release date'

/** What the direction button says, for screen readers and as a tooltip. */
export const orderNames = {
  numeric: { asc: 'lowest first', desc: 'highest first' },
  alphabetical: { asc: 'A to Z', desc: 'Z to A' }
} as const
