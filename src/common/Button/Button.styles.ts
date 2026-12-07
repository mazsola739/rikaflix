import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { charcoalGrey, darkJungleGreen, davyGrey, phoneQuery, watermelon, white } from 'styles/variables'
import { ButtonProps } from './Button.types'

const buttonColors = {
  active: {
    border: 'none',
    background: `${watermelon}`,
    color: `${darkJungleGreen}`,
    hoverBackground: `${watermelon}`,
    hoverColor: `${darkJungleGreen}`,
    cursor: 'pointer'
  },
  basic: {
    border: 'none',
    background: `${charcoalGrey}`,
    color: `${white}`,
    hoverBackground: `${davyGrey}`,
    hoverColor: `${watermelon}`,
    cursor: 'pointer'
  },
  blurred: {
    border: 'none',
    background: `${davyGrey + 'D8'}`,
    color: `${watermelon}`,
    hoverBackground: `${davyGrey + 'D8'}`,
    hoverColor: `${watermelon}`,
    cursor: 'pointer'
  },
  disabled: {
    border: 'none',
    background: `${charcoalGrey}`,
    color: `${davyGrey}`,
    hoverBackground: `${charcoalGrey}`,
    hoverColor: `${davyGrey}`,
    cursor: 'auto'
  },
  empty: {
    border: `1.5px solid ${watermelon}`,
    background: 'transparent',
    color: `${watermelon}`,
    hoverBackground: 'transparent',
    hoverColor: `${watermelon}`,
    cursor: 'pointer'
  },
  full: {
    border: 'none',
    background: `${watermelon}`,
    color: `${white}`,
    hoverBackground: `${watermelon}`,
    hoverColor: `${white}`,
    cursor: 'pointer'
  }
}

const buttonFont = {
  bold: { fontSize: '15px', phoneFontSize: '14px', fontWeight: '600' },
  light: { fontSize: '15px', phoneFontSize: '14px', fontWeight: '500' },
  tiny: { fontSize: '13px', phoneFontSize: '12px', fontWeight: '400' }
}

const buttonSize = {
  large: {
    width: '180px',
    height: '46px',
    phoneHeight: '42px'
  },
  medium: {
    width: '200px',
    height: '40px',
    phoneHeight: '38px'
  },
  normal: {
    width: '160px',
    height: '44px',
    phoneHeight: '40px'
  },
  small: {
    width: '32px',
    height: '32px',
    phoneHeight: '32px'
  }
}

export const StyledButton = styled.button<ButtonProps>(
  ({ color = 'full', font = 'light', size = 'normal' }) => css`
    border: ${buttonColors[color].border};
    border-radius: 4px;
    padding: 0;
    width: ${buttonSize[size].width};
    height: ${buttonSize[size].height};

    background: ${buttonColors[color].background};

    font-size: ${buttonFont[font].fontSize};
    font-family: Montserrat;
    font-weight: ${buttonFont[font].fontWeight};
    font-style: normal;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: ${buttonColors[color].color};

    transition:
      background-color 0.2s,
      color 0.2s,
      filter 0.2s;

    &:hover {
      cursor: ${buttonColors[color].cursor};
      background-color: ${buttonColors[color].hoverBackground};

      color: ${buttonColors[color].hoverColor};
      ${color === 'full' || color === 'active' ? 'filter: brightness(1.08);' : ''}
    }

    &:focus-visible {
      outline: 2px solid ${white};
      outline-offset: 2px;
    }

    &:disabled {
      cursor: default;
      opacity: 0.6;
    }

    ${phoneQuery} {
      height: ${buttonSize[size].phoneHeight};

      font-size: ${buttonFont[font].phoneFontSize};
    }
  `
)
