import styled from '@emotion/styled'
import { css } from '@emotion/react'

import { white, watermelon, charcoalGrey, darkJungleGreen, phoneQuery } from 'styles/variables'
import { SelectHeaderProps } from './MultiSelect.types'

const fieldOpacity = {
  white: {
    color: `${white}`
  },
  blurred: {
    color: `${white + '4D'}`
  }
}

const Triangle = css`
  &:after {
    border-width: 0 8px 8px 8px;
    border-color: transparent transparent ${watermelon} transparent;
  }
`

export const SelectContainer = styled.div`
  position: relative;
`

export const SelectHeader = styled.button<SelectHeaderProps>`
  position: relative;

  border: none;
  border-radius: 5px;
  width: 100%;
  height: 40px;
  padding: 0 32px 0 12px;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  background-color: ${charcoalGrey};

  font-size: 16px;
  text-align: left;
  font-weight: 300;
  font-family: Montserrat;
  color: ${({ color }) => fieldOpacity[color].color};

  &:hover {
    cursor: pointer;
  }
  &:after {
    position: absolute;
    content: '';
    top: 16px;
    right: 12px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 8px 8px 0 8px;
    border-color: ${watermelon} transparent transparent transparent;
  }
  ${({ isOpen }) => isOpen && Triangle}
`

export const SelectDropDown = styled.ul`
  position: absolute;
  z-index: 10;
  top: 100%;

  /* Three columns, so the list stays short enough to fit in the window under the field. */
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 4px;

  list-style: none;

  box-shadow: 0 8px 20px #000000aa;
  border: 1px solid ${charcoalGrey};
  border-radius: 4px;

  margin: 4px 0 0;
  width: max(100%, 440px);
  padding: 6px;

  background-color: ${darkJungleGreen};

  ${phoneQuery} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    width: 100%;
  }
`
