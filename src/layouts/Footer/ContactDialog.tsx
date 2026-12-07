import { Button } from 'common'
import { FormEvent, useEffect, useRef, useState } from 'react'
import {
  ContactActions,
  ContactClose,
  ContactField,
  ContactForm,
  ContactInput,
  ContactLead,
  ContactMessage,
  ContactNote,
  ContactOpen,
  ContactStatus,
  ContactTitle,
  ContactTop,
  ContactWindow,
  StyledContactClose
} from './ContactDialog.styles'

// Web3Forms (https://web3forms.com) sends the message to me by e-mail. The key is public: it can
// only send messages to my own inbox. The same form is on my other project pages.
const CONTACT_KEY = '8674bf2a-c248-426a-aed4-379fa983cb34'
const CONTACT_URL = 'https://api.web3forms.com/submit'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: '',
  sent: "Thank you! Your message is on its way, I'll write back soon.",
  failed: "Sorry, the message couldn't be sent. Please try again a bit later."
}

/** The "Contact me" link of the footer and its window with a short message form. */
export const ContactDialog = () => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) {
      // jsdom (the tests) has no showModal: the dialog is then simply open.
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    }
    if (!isOpen && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
  }, [isOpen])

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const message = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch(CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...message,
          access_key: CONTACT_KEY,
          subject: `Rikaflix: a message from ${String(message.name)}`,
          from_name: 'Rikaflix contact form'
        })
      })
      const data: { success?: boolean } = await response.json()
      if (!response.ok || !data.success) throw new Error('Not sent')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <ContactOpen
        type="button"
        onClick={() => {
          setStatus('idle')
          setIsOpen(true)
        }}
      >
        Contact me
      </ContactOpen>

      <ContactWindow
        ref={dialogRef}
        aria-labelledby="contact-title"
        onClose={() => setIsOpen(false)}
        // A click on the backdrop lands on the dialog itself, not on its content.
        onClick={event => event.target === event.currentTarget && setIsOpen(false)}
      >
        <ContactTop>
          <div>
            <ContactTitle id="contact-title">Drop me a line</ContactTitle>
            <ContactLead>A question, an idea or just a hello – my inbox isn't picky.</ContactLead>
          </div>
          <ContactClose type="button" aria-label="Close" title="Close" onClick={() => setIsOpen(false)}>
            <StyledContactClose />
          </ContactClose>
        </ContactTop>
        <ContactForm onSubmit={send}>
          <ContactField>
            Name
            <ContactInput name="name" required maxLength={100} autoComplete="name" />
          </ContactField>
          <ContactField>
            E-mail
            <ContactInput name="email" type="email" required maxLength={200} autoComplete="email" />
          </ContactField>
          <ContactField>
            Message
            <ContactMessage name="message" required maxLength={5000} rows={5} />
          </ContactField>
          {/* People don't see it, spam bots tick it. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
          {/* The Send button sits on the right, its status message to the left of it. */}
          <ContactActions>
            <ContactStatus role="status">{STATUS_TEXT[status]}</ContactStatus>
            <Button type="submit" size="normal" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
          </ContactActions>
          <ContactNote>Your message reaches me through Web3Forms. I only use your name and e-mail address to reply.</ContactNote>
        </ContactForm>
      </ContactWindow>
    </>
  )
}
