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

  /* The field's own × (it empties the search): a red cross instead of the browser's grey one. */
  &::-webkit-search-cancel-button {
    -webkit-appearance: none;

    width: 14px;
    height: 14px;
    margin: 0 14px 0 8px;

    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M1 1l12 12M13 1L1 13' stroke='%23F65261' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")
      center / contain no-repeat;

    cursor: pointer;
  }

  &:focus-visible {
    outline: 1px solid ${watermelon};
  }

  ${phoneQuery} {
    height: 42px;
    padding-left: 12px;

    /* 16px: smaller text would make iPhones zoom in when the field gets the focus. */
    font-size: 16px;

    /* The hint is a little smaller, so it fits next to the button. */
    &::placeholder {
      font-size: 13px;
    }
  }
`
