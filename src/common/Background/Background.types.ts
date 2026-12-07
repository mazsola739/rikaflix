export interface BackgroundProps {
  direction?: 'left' | 'right'
  position?: 'bottom' | 'middle' | 'top'
}

export interface TrackProps {
  direction: 'left' | 'right'
  /** Seconds for one full lap (one copy of the row). */
  duration: number
}

export interface RowsProps {
  isReady: boolean
}
