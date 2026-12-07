import { DOWN_ICON, UP_ICON, NUM_ASC_ICON, NUM_DESC_ICON, ALPHA_ASC_ICON, ALPHA_DESC_ICON } from 'assets'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { SortOrderIconProps } from './Sort.types'
import { watermelon, darkJungleGreen, white } from 'styles/variables'

const MenuAnimation = keyframes`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`

/** "Sort by", the field and the direction button, centred on one line. */
export const SortContainer = styled.div`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 10px;
`

export const SortBy = styled.p`
  opacity: 0.6;
  white-space: nowrap;

  margin: 0;

  text-transform: uppercase;
  color: ${white};
`

export const SortDropDown = styled.div`
  position: relative;

  user-select: none;
  color: ${white};
`

/** Buttons that look like the text around them. */
const plainButton = `
  border: none;
  border-radius: 2px;
  padding: 0;

  background: none;

  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${watermelon};
    outline-offset: 3px;
  }
`

/** The chosen field, with a small triangle: opens the menu. */
export const SortField = styled.button`
  ${plainButton}

  display: inline-flex;
  align-items: center;
  gap: 8px;

  white-space: nowrap;
  text-transform: uppercase;

  opacity: 0.9;

  &:hover {
    opacity: 1;
  }
`

const triangle = `
  flex-shrink: 0;

  width: 12px;
  height: 12px;

  color: ${watermelon};
`

export const StyledDown = styled(DOWN_ICON)(triangle)

export const StyledUp = styled(UP_ICON)(triangle)

/** Turns the direction around: the icon shows which way the list is sorted. */
export const SortDirection = styled.button`
  ${plainButton}

  display: inline-flex;
  align-items: center;
  justify-content: center;

  /* No taller than the text, so "Sort by" stays on the line of the genres. */
  border-radius: 4px;
  width: 24px;
  height: 20px;

  color: ${watermelon};

  transition: background-color 0.2s;

  &:hover {
    background-color: ${white + '14'};
  }
`

export const SortList = styled.ul`
  position: absolute;
  top: calc(100% + 8px);
  left: -14px;
  z-index: 10;

  display: flex;
  flex-direction: column;

  list-style: none;

  animation: ${MenuAnimation} 0.2s ease-out;

  box-shadow: 0px 5px 7px -1px #000000aa;
  border-radius: 4px;
  margin: 0;
  min-width: 160px;
  padding: 6px 0;

  background-color: ${darkJungleGreen};
`

export const SortListItem = styled.li`
  display: flex;
`

export const SortListOption = styled('button', { shouldForwardProp: prop => prop !== 'isSelected' })<{ isSelected: boolean }>`
  ${plainButton}

  border-radius: 0;
  width: 100%;
  padding: 8px 14px;

  font-weight: ${({ isSelected }) => (isSelected ? 600 : 400)};
  color: ${({ isSelected }) => (isSelected ? watermelon : white)};
  text-align: left;
  text-transform: uppercase;

  &:hover,
  &:focus-visible {
    outline: none;

    background-color: ${watermelon};

    color: ${white};
  }
`

const iconMap = (className?: string) => ({
  numeric: {
    asc: <NUM_ASC_ICON className={className} aria-hidden />,
    desc: <NUM_DESC_ICON className={className} aria-hidden />
  },
  alphabetical: {
    asc: <ALPHA_ASC_ICON className={className} aria-hidden />,
    desc: <ALPHA_DESC_ICON className={className} aria-hidden />
  }
})

export const StyledSortOrderIcon = styled(({ type, sortOrder, className }: SortOrderIconProps) => iconMap(className)[type][sortOrder])`
  width: 16px;
  height: 16px;
`
