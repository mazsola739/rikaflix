import styled from '@emotion/styled'
import { ModalMessage } from 'common/Modal/Modal.styles'

export const DeleteContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const DeleteTextContainer = styled.div``

export const DeleteQuestion = styled(ModalMessage)`
  margin-bottom: 4px;
`

/** The show's title, in the weight the congrats window gives it. */
export const DeleteTitle = styled(ModalMessage)`
  font-weight: 600;
`
