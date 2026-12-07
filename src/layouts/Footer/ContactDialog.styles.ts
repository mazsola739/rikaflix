import { X_MARK_ICON } from 'assets'
import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'
import { charcoalGrey, darkJungleGreen, phoneQuery, watermelon, white } from 'styles/variables'

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: none; }
`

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

/** A dark card like the site's modals, over a dimmed page. */
export const ContactWindow = styled.dialog`
  box-shadow: 0 10px 40px #000000aa;
  border: 1px solid ${charcoalGrey};
  border-radius: 4px;
  margin: auto;
  width: min(28rem, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 20px 24px 18px;

  background-color: ${darkJungleGreen};

  color: ${white};
  font-family: Montserrat;
  text-align: left;
  text-wrap: wrap;

  &[open] {
    display: flex;
    flex-direction: column;
    gap: 14px;

    animation: ${riseIn} 0.25s ease-out;
  }

  &::backdrop {
    background: ${charcoalGrey + 'A6'};
  }

  @media (prefers-reduced-motion: reduce) {
    &[open] {
      animation: none;
    }
  }

  ${phoneQuery} {
    padding: 16px 18px 14px;
  }
`

export const ContactTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`

/** Thin uppercase like the modal titles of the site. */
export const ContactTitle = styled.h2`
  margin: 0;

  color: ${watermelon};
  font-size: 22px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${phoneQuery} {
    font-size: 18px;
  }
`

export const ContactLead = styled.p`
  opacity: 0.7;

  margin: 6px 0 0;

  font-size: 13px;
`

export const ContactClose = styled.button`
  flex-shrink: 0;

  border: none;
  border-radius: 4px;
  padding: 2px;

  background: transparent;

  color: ${white};
  line-height: 0;
  cursor: pointer;
  opacity: 0.8;

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid ${watermelon};
  }
`

export const StyledContactClose = styled(X_MARK_ICON)`
  font-size: 22px;
`

export const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;

  font-size: 14px;
`

/** The label above its field, in the form labels' small red caps. */
export const ContactField = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;

  color: ${watermelon};
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
`

export const ContactInput = styled.input`
  border: 1px solid transparent;
  border-radius: 4px;
  padding: 10px 12px;

  background-color: ${charcoalGrey};

  color: ${white};
  font-family: Montserrat;
  /* 16px: smaller text would make iPhones zoom in when the field gets the focus. */
  font-size: 16px;
  font-weight: 400;
  text-transform: none;
  letter-spacing: normal;

  &:focus-visible {
    border-color: ${watermelon};
    outline: none;
  }
`

export const ContactMessage = styled(ContactInput.withComponent('textarea'))`
  min-height: 6em;
  line-height: 1.4;
  resize: vertical;
`

export const ContactActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  & button {
    flex-shrink: 0;
    margin-left: auto;
  }
`

export const ContactStatus = styled.p`
  margin: 0;
  min-height: 1.25rem;

  font-size: 13px;
`

export const ContactNote = styled.p`
  opacity: 0.55;

  margin: 0;

  font-size: 11px;
  line-height: 1.4;
`
