import styled from '@emotion/styled'
import { darkJungleGreen, phoneQuery, watermelon, white } from 'styles/variables'

export const StyledInput = styled.input`
  border: none;
  border-radius: 4px;
  flex: 1;
  min-width: 0;
  height: 46px;
  padding-left: 16px;

  background-color: ${darkJungleGreen + 'D8'};

  font-size: 16px;
  font-family: Montserrat;
  font-weight: 400;
  font-style: normal;
  color: ${white};

  &:focus-visible {
    outline: 1px solid ${watermelon};
  }

  ${phoneQuery} {
    height: 42px;
    padding-left: 12px;

    /* 16px: smaller text would make iPhones zoom in when the field gets the focus. */
    font-size: 16px;
  }
`
