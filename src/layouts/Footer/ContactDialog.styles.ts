import styled from '@emotion/styled'
import { FieldTextArea } from 'common'
import { watermelon, white } from 'styles/variables'

/** "Contact me" among the footer links: looks like the links next to it. */
export const ContactOpen = styled.button`
  border: none;
  padding: 0;

  background: none;

  color: ${white};
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  cursor: pointer;

  transition: text-decoration-color 0.2s;

  &:hover,
  &:focus-visible {
    text-decoration-color: ${watermelon};
  }
`

/** The fields come from the show form (label, field, the room under it), so the two windows match. */
export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
`

/** The overview field of the show form, a little taller for a letter. */
export const ContactMessage = styled(FieldTextArea)`
  height: 128px;
`

export const ContactStatus = styled.p`
  flex: 1 1 auto;

  margin: 0;
  min-height: 1.25rem;

  font-size: 13px;

  &:empty {
    display: none;
  }
`

export const ContactNote = styled.p`
  opacity: 0.55;

  margin: 12px 0 0;

  font-size: 11px;
  line-height: 1.4;
`
