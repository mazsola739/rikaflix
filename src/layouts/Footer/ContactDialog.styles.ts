import styled from '@emotion/styled'
import { charcoalGrey, phoneQuery, watermelon, white } from 'styles/variables'

/** "Contact me" among the footer links: looks like the links next to it. */
export const ContactOpen = styled.button`
  border: none;
  padding: 0;

  background: none;

  color: inherit;
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: ${white};
  }
`

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;

  font-size: 14px;
`

/** The label above its field, like the labels of the show form. */
export const ContactField = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;

  color: ${watermelon};
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;

  ${phoneQuery} {
    gap: 4px;

    font-size: 11px;
  }
`

/** Like the fields of the show form. */
export const ContactInput = styled.input`
  border: none;
  border-radius: 4px;
  height: 40px;
  padding: 0 12px;

  background-color: ${charcoalGrey};

  color: ${white};
  font-family: Montserrat;
  /* 16px: smaller text would make iPhones zoom in when the field gets the focus. */
  font-size: 16px;
  font-weight: 400;
  text-transform: none;
  letter-spacing: normal;

  &:focus-visible {
    outline: 1px solid ${watermelon};
  }
`

export const ContactMessage = styled(ContactInput.withComponent('textarea'))`
  height: auto;
  min-height: 6em;
  padding: 9px 12px;

  line-height: 1.4;
  resize: vertical;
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

  margin: 0;

  font-size: 11px;
  line-height: 1.4;
`
