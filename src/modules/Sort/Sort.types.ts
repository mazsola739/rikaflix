export type SortLabel = 'Release date' | 'Rating' | 'Title'
export type SortOrder = 'desc' | 'asc'
export type SortType = 'numeric' | 'alphabetical'

export interface SortMenuItem {
  label: SortLabel
  type: SortType
  /** The direction a field starts in when it is picked. */
  defaultOrder: SortOrder
}

export type SortBy = `${SortLabel} ${SortOrder}`

export interface SortProps {
  changeMovieSorting: (props: SortBy) => void
}

export interface SortOrderIconProps {
  sortOrder: 'asc' | 'desc'
  type: 'numeric' | 'alphabetical'
  className?: string
}
