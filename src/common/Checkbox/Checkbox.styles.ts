import styled from '@emotion/styled'
import { charcoalGrey, white, watermelon } from 'styles/variables'

export const CheckboxWrapper = styled.li`
  border-radius: 4px;

  &:hover {
    background-color: ${charcoalGrey + '80'};
  }
`

/** A compact row: the box, then the genre, vertically centred. */
export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;

  opacity: 0.85;

  height: 30px;
  padding: 0 6px;

  cursor: pointer;

  &:hover {
    opacity: 1;
  }
`

export const HiddenCheckbox = styled.input`
  position: absolute;

  opacity: 0;

  width: 0;
  height: 0;
`

export const StyledCheckbox = styled.span`
  position: relative;
  flex-shrink: 0;

  border-radius: 1.5px;
  width: 14px;
  height: 14px;

  background-color: ${white};

  ${HiddenCheckbox}:focus-visible + & {
    outline: 2px solid ${watermelon};
    outline-offset: 2px;
  }
  ${HiddenCheckbox}:checked + & {
    background-color: ${watermelon};
  }
  ${HiddenCheckbox}:checked + &:after {
    content: '';
    position: absolute;
    top: 1px;
    left: 4px;

    display: block;
    transform: rotate(45deg);

    border: solid white;
    border-width: 0 2px 2px 0;
    width: 4px;
    height: 9px;
  }
`

export const StyledLabelName = styled.span`
  overflow: hidden;

  font-size: 14px;
  white-space: nowrap;
  text-overflow: ellipsis;
`
