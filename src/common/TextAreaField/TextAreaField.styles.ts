import styled from '@emotion/styled'
import { charcoalGrey, white } from 'styles/variables'

export const StyledTextArea = styled.textarea`
  border: none;
  border-radius: 4px;
  width: 100%;
  height: 160px;
  padding: 12px 14px;

  background-color: ${charcoalGrey};

  font-size: 16px;
  line-height: 1.4;
  resize: vertical;
  font-family: Montserrat;
  font-style: normal;
  color: ${white};
`
