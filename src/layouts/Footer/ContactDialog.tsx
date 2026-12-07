import { Button, FieldInput, FormFieldContainer, FormFieldLabelName, Modal, ModalActions } from 'common'
import { FormEvent, ReactNode, useState } from 'react'
import { ContactForm, ContactMessage, ContactNote, ContactOpen, ContactStatus } from './ContactDialog.styles'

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

/** A label above its field: the same pieces as the fields of the show form. */
const ContactField = ({ label, children }: { label: string; children: ReactNode }) => (
  <FormFieldContainer>
    <label>
      <FormFieldLabelName>{label}</FormFieldLabelName>
      {children}
    </label>
  </FormFieldContainer>
)

/** The "Contact me" link of the footer and its window with a short message form, in the site's own window. */
export const ContactDialog = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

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

      <Modal isShown={isOpen} hide={() => setIsOpen(false)} title="Drop me a line" lead="A question, an idea or just a hello – my inbox isn't picky." size="narrow">
        <ContactForm onSubmit={send}>
          <ContactField label="Name">
            <FieldInput colorVariant="white" name="name" required maxLength={100} autoComplete="name" />
          </ContactField>
          <ContactField label="E-mail">
            <FieldInput colorVariant="white" name="email" type="email" required maxLength={200} autoComplete="email" />
          </ContactField>
          <ContactField label="Message">
            <ContactMessage name="message" required maxLength={5000} rows={5} />
          </ContactField>
          {/* People don't see it, spam bots tick it. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
          {/* The Send button sits on the right, its status message to the left of it. */}
          <ModalActions>
            <ContactStatus role="status">{STATUS_TEXT[status]}</ContactStatus>
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
          </ModalActions>
          <ContactNote>Your message reaches me through Web3Forms. I only use your name and e-mail address to reply.</ContactNote>
        </ContactForm>
      </Modal>
    </>
  )
}
