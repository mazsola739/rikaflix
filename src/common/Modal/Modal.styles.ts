import { X_MARK_ICON } from 'assets'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { charcoalGrey, darkJungleGreen, phoneQuery, tabletQuery, watermelon, white } from 'styles/variables'

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: none; }
`

export const ModalBackground = styled.div`
  animation: ${fadeIn} 0.2s ease-out;

  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;

  background-color: ${charcoalGrey + 'A6'};
`

export const ModalContainer = styled.div`
  position: relative;
  z-index: 100;

  display: inline-block;
  opacity: 1;

  overflow-y: auto;

  box-shadow:
    0 0 2px #0000001a,
    0 2px 10px #00000012,
    0 10px 20px #0000000d,
    0 10px 50px #0000000d;
  border-radius: 4px;
  min-width: 200px;
  min-height: 200px;
  /* Never wider or taller than the screen, leaving a 16px margin. */
  max-width: min(980px, calc(100vw - 32px));
  max-height: min(700px, calc(100vh - 32px));
  max-height: min(700px, calc(100dvh - 32px));

  background-color: ${darkJungleGreen};

  animation: ${riseIn} 0.25s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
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

export const ModalInfoBar = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  padding: 30px 30px 30px 60px;

  ${tabletQuery} {
    padding: 24px 24px 24px 40px;
  }

  ${phoneQuery} {
    padding: 16px 16px 16px 24px;
  }
`

export const ModalTitleHolder = styled.div`
  display: flex;
`

export const ModalTitle = styled.h2`
  margin: 0;
  padding: 24px 0 0 0;

  font-size: 28px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${phoneQuery} {
    padding-top: 12px;

    font-size: 20px;
  }
`

/** The close cross: a real button, so it works with the keyboard too. */
export const ModalIcon = styled.button`
  align-self: flex-start;

  border: none;
  border-radius: 4px;
  margin: 0;
  padding: 2px;

  background: transparent;

  line-height: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${watermelon};
  }
`

export const StyledClose = styled(X_MARK_ICON)`
  font-size: 22px;
  color: ${white};

  opacity: 0.8;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`

export const ContextWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-content: center;

  margin: 0;
  padding: 0 60px 60px 60px;

  /* The content (form, question) is never wider than the dialog. */
  & > * {
    max-width: 100%;
  }

  ${tabletQuery} {
    padding: 0 40px 40px;
  }

  ${phoneQuery} {
    padding: 0 24px 24px;
  }
`
