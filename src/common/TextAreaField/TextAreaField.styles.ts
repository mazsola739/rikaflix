import styled from '@emotion/styled'
import { charcoalGrey, watermelon, white } from 'styles/variables'

export const StyledTextArea = styled.textarea`
  border: none;
  border-radius: 4px;
  width: 100%;
  height: 72px;
  min-height: 56px;
  max-height: 40vh;
  padding: 9px 12px;

  background-color: ${charcoalGrey};

  font-size: 16px;
  line-height: 1.4;
  resize: vertical;
  font-family: Montserrat;
  font-style: normal;
  color: ${white};

  &::placeholder {
    color: ${white + '4D'};
  }

  &:focus-visible {
    outline: 1px solid ${watermelon};
  }
`
