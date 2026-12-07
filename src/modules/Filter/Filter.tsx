import { Constants } from 'constant'
import { useShowContext } from 'helper'
import { Switcher, Sort } from 'modules'
import { RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { FilterContainer, FilterContents, FilterOptions, FilterItem, FilterOverflowMenu, FilterMore, FilterMoreOptions, FilterMoreOption, Underline } from './Filter.styles'
import { arrangeGenres, createGenreMeasurer, getAllGenres } from './Filter.utils'

/** On a wide screen the first 7 genres are listed, the rest are under "...more". */
const MAX_INLINE_GENRES = 7
/** "...more" is padded by 10px on both sides. */
const MORE_PADDING = 20

/** Which genres fit next to each other in `optionsRef` (the selected one always among them); follows the width of the screen. */
const useGenreRow = (optionsRef: RefObject<HTMLDivElement | null>, genres: string[], selected: string) => {
  const [row, setRow] = useState(() => ({ shown: genres.slice(0, MAX_INLINE_GENRES), hidden: genres.slice(MAX_INLINE_GENRES) }))

  useEffect(() => {
    const element = optionsRef.current
    if (!element) return

    let isActive = true
    const update = () => {
      const measure = isActive && createGenreMeasurer(element)
      if (!measure) return

      setRow(arrangeGenres(genres, selected, measure, element.clientWidth, measure(Constants.MORE) + MORE_PADDING, MAX_INLINE_GENRES))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    // Measure again once Montserrat has loaded: the fallback font has different widths.
    document.fonts?.ready.then(update)

    return () => {
      isActive = false
      observer.disconnect()
    }
  }, [optionsRef, genres, selected])

  return row
}

export const Filter = () => {
  const { showsProps, setShowsProps, allShowOfType } = useShowContext()
  const selected = showsProps.genres[0] ?? 'All'

  // The genres of every show of the chosen type: the list stays the same while a genre or a search narrows the results.
  const genreTitles = useMemo(() => getAllGenres(allShowOfType), [allShowOfType])
  const optionsRef = useRef<HTMLDivElement | null>(null)
  const { shown, hidden } = useGenreRow(optionsRef, genreTitles, selected)

  const selectGenre = (genre: string) => {
    setShowsProps(prev => ({
      ...prev,
      genres: [genre],
      page: '1'
    }))
  }

  return (
    <FilterContainer>
      <FilterContents>
        <FilterOptions ref={optionsRef}>
          <Switcher
            options={shown}
            selected={selected}
            onSelect={selectGenre}
            renderItem={(option, isSelected) => <FilterItem isSelected={isSelected}>{option}</FilterItem>}
            name="genre-options"
            slideVerticalPosition="-11.9px"
          />
          {hidden.length > 0 && (
            // Focusable, so a tap opens the list on touch screens, where there is no hover.
            <FilterOverflowMenu tabIndex={0}>
              <FilterMore>{Constants.MORE}</FilterMore>
              <FilterMoreOptions>
                {hidden.map(genre => (
                  <FilterMoreOption
                    key={genre}
                    onClick={event => {
                      selectGenre(genre)
                      // Close the list: it stays open while it has the focus.
                      event.currentTarget.closest<HTMLElement>('[tabindex]')?.blur()
                    }}
                  >
                    {genre}
                  </FilterMoreOption>
                ))}
              </FilterMoreOptions>
            </FilterOverflowMenu>
          )}
        </FilterOptions>
        <Sort changeMovieSorting={sortBy => setShowsProps(prev => ({ ...prev, sortBy, page: '1' }))} />
      </FilterContents>
      <Underline />
    </FilterContainer>
  )
}
