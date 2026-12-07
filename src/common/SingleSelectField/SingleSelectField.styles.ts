import styled from '@emotion/styled'
import { white, charcoalGrey, watermelon } from 'styles/variables'
import { ColorProps } from './SingleSelectField.types'

const fieldOpacity = {
  white: {
    color: `${white}`
  },
  blurred: {
    color: `${white + '4D'}`
  }
}

export const StyledSelect = styled.select<ColorProps>`
  width: 100%;
  height: 40px;
  padding: 0 8px;

  background-color: ${charcoalGrey};

  border: none;
  border-radius: 4px;

  font-size: 16px;
  font-weight: normal;
  font-family: Montserrat;

  color: ${({ color }) => fieldOpacity[color].color};

  &:focus-visible {
    outline: 1px solid ${watermelon};
  }
`

export const StyledOption = styled.option<ColorProps>`
  color: ${({ color }) => fieldOpacity[color].color};
`
