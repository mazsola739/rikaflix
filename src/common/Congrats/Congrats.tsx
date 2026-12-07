import { Button, ModalActions } from 'common'
import { Constants, ButtonText } from 'constant'
import { CongratsWrapper, CongratsIconHolder, StyledCheck, CongratsMessage } from './Congrats.styles'
import { CongratsProps } from './Congrats.types'

/** The body of the window after a show is added: its title (Congratulations!) sits in the window's own title bar, like the others. */
export const Congrats = ({ closeModal, title = 'The show' }: CongratsProps) => {
  return (
    <>
      <CongratsWrapper>
        <CongratsIconHolder>
          <StyledCheck />
        </CongratsIconHolder>
        <CongratsMessage>
          <strong>{title}</strong>
          {Constants.MEDIA_ADDED}
        </CongratsMessage>
      </CongratsWrapper>
      <ModalActions>
        <Button onClick={closeModal}>{ButtonText.OK}</Button>
      </ModalActions>
    </>
  )
}
