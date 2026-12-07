import styled from '@emotion/styled'
import { GENRE_GAP } from './Filter.utils'
import { darkJungleGreen, watermelon, davyGrey, white, phoneQuery, tabletQuery } from 'styles/variables'

export const FilterContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;

  height: 60px;
  padding: 0 60px;

  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.8px;

  ${tabletQuery} {
    padding: 0 24px;
  }

  /* The sort menu gets a line of its own: the spacing is set here, as the height grows. */
  ${phoneQuery} {
    justify-content: flex-start;
    gap: 9px;

    height: auto;
    padding: 0 16px 9px;

    font-size: 12px;
    letter-spacing: 0.6px;
  }
`

export const FilterContents = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;

  width: 100%;
  padding-top: 10px;

  color: ${white};

  /* Sort by on top, so the genres stay right above the underline that marks the selected one. */
  ${phoneQuery} {
    flex-direction: column-reverse;
    gap: 14px;
  }
`

/** Takes the width the sort menu leaves: Filter.tsx shows as many genres as fit in it. */
export const FilterOptions = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1 1 auto;
  gap: ${GENRE_GAP}px;

  min-width: 0;
`

/** A genre of the row: the selected one in full white. */
export const FilterItem = styled('p', { shouldForwardProp: prop => prop !== 'isSelected' })<{ isSelected: boolean }>`
  opacity: ${({ isSelected }) => (isSelected ? 1 : 0.75)};

  transition: opacity 0.2s;

  margin: 0;

  &:hover {
    opacity: 1;
  }
`

export const FilterMore = styled.p`
  opacity: 0.75;

  white-space: nowrap;

  margin: 0px;
  padding: 0 10px;

  cursor: default;

  &:hover {
    opacity: 1;
  }
`

export const FilterMoreOptions = styled.div`
  position: absolute;
  z-index: 10;

  display: none;
  opacity: 0.9;

  box-shadow: 0px 5px 7px -1px #000000aa;
  border: 0;
  border-bottom-right-radius: 4px;
  border-bottom-left-radius: 4px;
  padding: 8px 0 4px 0;

  background-color: ${darkJungleGreen};

  white-space: nowrap;

  /* Opens to the left, so it doesn't run off the right edge of the screen. */
  ${phoneQuery} {
    right: 0;
  }
`

export const FilterMoreOption = styled.button`
  display: block;
  opacity: 0.8;

  border: none;
  width: 100%;
  padding: 10px;

  background: none;

  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: left;
  text-transform: inherit;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    opacity: 1;
    outline: none;

    background-color: ${watermelon};
  }
`

export const FilterOverflowMenu = styled.div`
  position: relative;

  display: block;

  &:hover ${FilterMoreOptions}, &:focus-within ${FilterMoreOptions} {
    display: block;
  }
`

export const Underline = styled.div`
  width: 100%;
  height: 4px;

  background-color: ${davyGrey};

  box-shadow: inset 0 -1px 1px black;
  border-radius: 3px;
`
