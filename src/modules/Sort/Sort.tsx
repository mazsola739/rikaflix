import { useState, useRef, useEffect } from 'react'
import { DEFAULT_SORT_OPTION, menuItems, orderNames } from './Sort.data'
import { SortContainer, SortBy, SortDropDown, SortField, StyledDown, StyledUp, SortDirection, SortList, SortListItem, SortListOption, StyledSortOrderIcon } from './Sort.styles'
import { SortProps, SortLabel, SortOrder } from './Sort.types'

/** "Sort by", the field (a small menu of three) and a button that turns the direction around. */
export const Sort = ({ changeMovieSorting }: SortProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [label, setLabel] = useState<SortLabel>(DEFAULT_SORT_OPTION)
  const [order, setOrder] = useState<SortOrder>('desc')
  const selectSortRef = useRef<HTMLDivElement | null>(null)

  const { type } = menuItems.find(item => item.label === label) ?? menuItems[0]

  useEffect(() => {
    if (!isOpen) return
    // Close the sort menu when clicking anywhere outside of it, or with Escape.
    const closeOnClickOutside = (event: Event) => {
      if (!event.composedPath().includes(selectSortRef.current as HTMLDivElement)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setIsOpen(false)
    window.addEventListener('click', closeOnClickOutside)
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      window.removeEventListener('click', closeOnClickOutside)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  const sortBy = (newLabel: SortLabel, newOrder: SortOrder) => {
    setLabel(newLabel)
    setOrder(newOrder)
    changeMovieSorting(`${newLabel} ${newOrder}`)
  }

  const flip = () => sortBy(label, order === 'asc' ? 'desc' : 'asc')

  return (
    <SortContainer>
      <SortBy id="sort-by">Sort by</SortBy>
      <SortDropDown ref={selectSortRef}>
        <SortField type="button" aria-haspopup="listbox" aria-expanded={isOpen} aria-labelledby="sort-by sort-field" id="sort-field" onClick={() => setIsOpen(prev => !prev)}>
          {label}
          {isOpen ? <StyledUp aria-hidden /> : <StyledDown aria-hidden />}
        </SortField>

        {isOpen && (
          <SortList role="listbox" aria-labelledby="sort-by">
            {menuItems.map(item => (
              <SortListItem key={item.label} role="option" aria-selected={item.label === label}>
                <SortListOption
                  type="button"
                  isSelected={item.label === label}
                  onClick={() => {
                    // The chosen field again turns the direction around; another one starts in its usual direction.
                    if (item.label === label) flip()
                    else sortBy(item.label, item.defaultOrder)
                    setIsOpen(false)
                  }}
                >
                  {item.label}
                </SortListOption>
              </SortListItem>
            ))}
          </SortList>
        )}
      </SortDropDown>
      <SortDirection type="button" onClick={flip} aria-label={`${orderNames[type][order]}, click to reverse`} title={`${orderNames[type][order]} (click to reverse)`}>
        <StyledSortOrderIcon type={type} sortOrder={order} />
      </SortDirection>
    </SortContainer>
  )
}
