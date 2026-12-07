import { CHECK_ICON } from 'assets'
import styled from '@emotion/styled'
import { white, watermelon } from 'styles/variables'
import { ModalMessage } from 'common/Modal/Modal.styles'

/** The red tick and the message side by side, like the question of the delete window. */
export const CongratsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  color: ${white};
`

export const CongratsIconHolder = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  width: 44px;
  height: 44px;

  background-color: ${watermelon};
`

export const StyledCheck = styled(CHECK_ICON)`
  font-size: 28px;
  color: ${white};
`

export const CongratsMessage = styled(ModalMessage)`
  & strong {
    font-weight: 600;
  }
`
