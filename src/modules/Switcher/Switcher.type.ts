import type { ReactElement } from 'react'

export interface SwitcherProps<Option> {
  /** The options shown in the row. */
  options: readonly Option[]
  /** The selected option: underlined when it is in the row. */
  selected: Option
  onSelect: (option: Option) => void
  renderItem: (option: Option, isSelected: boolean) => ReactElement
  name: string
  slideVerticalPosition?: string
}

export interface HorizontalPositionProps {
  leftPosition: number
  rightPosition: number
  direction: 'left' | 'right' | undefined
}

export interface SwitchSlideProps {
  horizontalPosition: HorizontalPositionProps
  bottomPosition: string
}
