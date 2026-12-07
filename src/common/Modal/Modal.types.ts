import { ReactNode } from 'react'

export type ModalSize = 'narrow' | 'medium' | 'wide'

export interface ModalProps {
  title: string
  isShown: boolean
  hide: () => void
  children?: ReactNode
  /** A short line under the title. */
  lead?: string
  /** narrow: a message (contact), medium: a question (delete, congrats), wide: the show form. */
  size?: ModalSize
  /** A click next to the window closes it; off where a half-filled form would be lost. */
  closeOnBackdrop?: boolean
}
