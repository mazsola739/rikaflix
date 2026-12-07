import { X_MARK_ICON } from 'assets'
import { css, keyframes } from '@emotion/react'
import styled from '@emotion/styled'
import { charcoalGrey, darkJungleGreen, phoneQuery, watermelon, white } from 'styles/variables'
import { ModalSize } from './Modal.types'

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: none; }
`

const widths: Record<ModalSize, string> = {
  narrow: '460px',
  medium: '560px',
  wide: '900px'
}

/** The dark card of every window, over the dimmed page. */
export const ModalWindow = styled('dialog', { shouldForwardProp: prop => prop !== 'size' })<{ size: ModalSize }>(
  ({ size }) => css`
    box-shadow:
      0 10px 40px #000000aa,
      0 2px 10px #00000040;
    border: 1px solid ${charcoalGrey};
    border-radius: 4px;
    margin: auto;
    /* Never wider or taller than the screen, leaving a 16px margin. */
    width: min(${widths[size]}, calc(100vw - 32px));
    max-width: none;
    max-height: calc(100vh - 32px);
    max-height: calc(100dvh - 32px);
    padding: 0;

    background-color: ${darkJungleGreen};

    color: ${white};
    font-family: Montserrat;
    text-align: left;
    text-wrap: wrap;

    overflow-y: auto;

    /* Focused on opening (see Modal.tsx): the window needs no ring of its own. */
    &:focus,
    &:focus-visible {
      outline: none;
    }

    &[open] {
      animation: ${riseIn} 0.25s ease-out;
    }

    &::backdrop {
      background-color: ${charcoalGrey + 'A6'};

      animation: ${fadeIn} 0.2s ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
      &[open],
      &::backdrop {
        animation: none;
      }
    }

    &::-webkit-scrollbar {
      width: 10px;
    }
    &::-webkit-scrollbar-track {
      background: ${darkJungleGreen};
    }
    &::-webkit-scrollbar-thumb {
      border: none;
      border-radius: 20px;

      background-color: ${watermelon};
    }
  `
)

/** The title (and the line under it) on the left, the ✕ on the right. */
export const ModalInfoBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  padding: 22px 22px 0 28px;

  ${phoneQuery} {
    padding: 16px 14px 0 18px;
  }
`

export const ModalTitle = styled.h2`
  margin: 0;

  color: ${watermelon};
  font-size: 22px;
  font-weight: 300;
  line-height: 1.25;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${phoneQuery} {
    font-size: 18px;
  }
`

export const ModalLead = styled.p`
  opacity: 0.7;

  margin: 6px 0 0;

  font-size: 13px;
  line-height: 1.4;
`

/** The close cross: a real button, so it works with the keyboard too. */
export const ModalIcon = styled.button`
  flex-shrink: 0;

  border: none;
  border-radius: 4px;
  margin: 0;
  padding: 2px;

  background: transparent;

  color: ${white};
  line-height: 0;
  cursor: pointer;
  opacity: 0.8;

  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid ${watermelon};
  }
`

export const StyledClose = styled(X_MARK_ICON)`
  font-size: 22px;
`

export const ContextWrapper = styled.div`
  padding: 16px 28px 24px;

  ${phoneQuery} {
    padding: 12px 18px 18px;
  }
`

/** The plain text of a window (delete, congrats), the same size everywhere. */
export const ModalMessage = styled.p`
  margin: 0;

  font-size: 15px;
  line-height: 1.45;

  ${phoneQuery} {
    font-size: 14px;
  }
`

/** The buttons at the bottom of a window, on the right; full width on a phone. */
export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;

  margin-top: 20px;

  ${phoneQuery} {
    margin-top: 16px;

    & button {
      flex: 1;
      min-width: 0;
    }
  }
`
