import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { SwitchOptions, SwitchLabel, SwitchRadio, SwitchSlide } from './Switcher.styles'
import { SwitcherProps, HorizontalPositionProps } from './Switcher.type'

const NO_POSITION: HorizontalPositionProps = { leftPosition: NaN, rightPosition: NaN, direction: undefined }

/** A row of radio options; the red line slides under the selected one. */
export const Switcher = <Option extends string>({ options, renderItem, name, selected, onSelect, slideVerticalPosition = '-6px' }: SwitcherProps<Option>) => {
  const optionHolderRef = useRef<HTMLDivElement | null>(null)
  const [horizontalPosition, setHorizontalPosition] = useState<HorizontalPositionProps>(NO_POSITION)

  const changeSlidePosition = useCallback(() => {
    const holder = optionHolderRef.current
    const option = holder?.querySelector<HTMLInputElement>("[type='radio']:checked")?.labels?.[0]

    // The selected option isn't in the row: then there is nothing to underline.
    if (!holder || !option) {
      setHorizontalPosition(NO_POSITION)
      return
    }

    setHorizontalPosition(prevState => ({
      leftPosition: option.offsetLeft,
      rightPosition: holder.offsetWidth - (option.offsetWidth + option.offsetLeft),
      direction: option.offsetLeft > prevState.leftPosition ? 'right' : 'left'
    }))
  }, [])

  // Follows the selection, the options shown and the width of the row.
  useLayoutEffect(changeSlidePosition, [changeSlidePosition, selected, options])

  useLayoutEffect(() => {
    const observer = new ResizeObserver(changeSlidePosition)
    observer.observe(optionHolderRef.current as HTMLDivElement)
    return () => observer.disconnect()
  }, [changeSlidePosition])

  return (
    <SwitchOptions ref={optionHolderRef} role="radiogroup">
      {options.map(option => (
        <SwitchLabel key={option}>
          <SwitchRadio type="radio" name={name} value={option} checked={option === selected} onChange={() => onSelect(option)} />
          {renderItem(option, option === selected)}
        </SwitchLabel>
      ))}
      <SwitchSlide bottomPosition={slideVerticalPosition} horizontalPosition={horizontalPosition} />
    </SwitchOptions>
  )
}
