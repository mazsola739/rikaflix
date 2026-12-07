import { useEffect, useId, useRef } from 'react'
import ReactDOM from 'react-dom'
import { ModalWindow, ModalInfoBar, ModalTitle, ModalLead, ModalIcon, StyledClose, ContextWrapper } from './Modal.styles'
import { ModalProps } from './Modal.types'

/** The window itself: a native dialog, so Escape closes it and the keyboard stays inside it while it is open. */
const ModalDialog = ({ title, lead, children, hide, size = 'medium', closeOnBackdrop = true }: Omit<ModalProps, 'isShown'>) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    // jsdom (the tests) has no showModal: the dialog is then simply open.
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
    // The window itself takes the focus, not its first button: every window opens the same way,
    // without a focus ring on the ✕ (Tab still reaches it, and Escape still closes).
    dialog.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <ModalWindow
      ref={dialogRef}
      size={size}
      tabIndex={-1}
      aria-labelledby={title ? titleId : undefined}
      // Escape: the window is closed by React, like with the ✕.
      onCancel={event => {
        event.preventDefault()
        hide()
      }}
      // A click on the backdrop lands on the dialog itself, not on its content.
      onClick={event => closeOnBackdrop && event.target === event.currentTarget && hide()}
    >
      <ModalInfoBar>
        <div>
          {title && <ModalTitle id={titleId}>{title}</ModalTitle>}
          {lead && <ModalLead>{lead}</ModalLead>}
        </div>
        <ModalIcon type="button" onClick={hide} aria-label="Close" title="Close">
          <StyledClose />
        </ModalIcon>
      </ModalInfoBar>
      <ContextWrapper>{children}</ContextWrapper>
    </ModalWindow>
  )
}

/** Every window of the site (add, edit, delete, congrats, contact): the same card, title, ✕ and opening. */
export const Modal = ({ isShown, ...props }: ModalProps) => (isShown ? ReactDOM.createPortal(<ModalDialog {...props} />, document.body) : null)
