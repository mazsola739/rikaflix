import { Logo } from 'common'
import { useShowContext } from 'helper'
import { useDispatch } from 'react-redux'
import { mediaApi } from 'store'
import { hasBrowserChanges, resetBrowserData } from 'store/service/browserBaseQuery'
import { ContactDialog } from './ContactDialog'
import { FooterElement, FooterLine, FooterLinks, FooterLink, ResetButton } from './Footer.styles'

const PORTFOLIO_URL = 'https://mazsola739.github.io/mazsola739/'
const REPO_URL = 'https://github.com/mazsola739/rikaflix'
const SUPPORT_URL = 'https://mazsola739.github.io/mazsola739/support/'

/** Like the footers of my other project pages: years and stack, a joke line, then the links. */
export const Footer = () => {
  const dispatch = useDispatch()
  // Subscribing to the list makes the footer re-render after every add/edit/delete,
  // so the reset button shows up as soon as there are local changes.
  useShowContext()

  // Drops this visitor's local edits and reloads the original list.
  const resetData = () => {
    resetBrowserData()
    dispatch(mediaApi.util.resetApiState())
  }

  return (
    <FooterElement>
      <Logo />
      <FooterLine>2021–2026 · React, TypeScript, Redux Toolkit, React Router, Formik, Emotion</FooterLine>
      <FooterLine>Six hundred shows on the shelf, and the longest part of movie night is still choosing one.</FooterLine>
      {/* A div, not a p: the Contact me window inside it has headings and paragraphs. */}
      <FooterLinks>
        <FooterLink href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
          Portfolio
        </FooterLink>
        {' · '}
        <FooterLink href={REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </FooterLink>
        {' · '}
        <FooterLink href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
          Sponsor me
        </FooterLink>
        {' · '}
        <ContactDialog />
      </FooterLinks>
      {hasBrowserChanges() && (
        <FooterLine>
          <ResetButton type="button" onClick={resetData}>
            Reset my changes
          </ResetButton>
        </FooterLine>
      )}
    </FooterElement>
  )
}
