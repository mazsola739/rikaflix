import styled from '@emotion/styled'
import { charcoalGrey, phoneQuery, white } from 'styles/variables'

/** The site's red, lightened so the small text reads on the grey bar (5:1; the plain red would only reach 3:1). */
const footerInk = '#FF9AA2'

/** Three small centred lines under the logo, quiet fine print in the site's red. */
export const FooterElement = styled.footer`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;

  padding: 18px 16px 20px;

  background-color: ${charcoalGrey};

  font-size: 13px;
  line-height: 1.45;
  text-align: center;

  /* Lines balanced, so no lone word hangs on a line of its own. */
  & > p,
  & > div {
    text-wrap: balance;
  }

  & > :first-child {
    margin-bottom: 4px;
  }

  ${phoneQuery} {
    gap: 6px;

    padding: 16px 20px 18px;

    font-size: 12px;
  }
`

export const FooterLine = styled.p`
  margin: 0;

  color: ${footerInk};
`

/** Portfolio · GitHub · Contact me */
export const FooterLinks = styled.div`
  color: ${footerInk};
`

export const FooterLink = styled.a`
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover,
  &:focus-visible {
    color: ${white};
  }
`

export const ResetButton = styled.button`
  border: 1px solid currentColor;
  border-radius: 4px;
  margin-top: 4px;
  padding: 2px 10px;

  background: transparent;

  color: inherit;
  font: inherit;
  font-size: 11px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: ${white};
  }
`
