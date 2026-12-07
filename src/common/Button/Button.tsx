import { StyledButton } from './Button.styles'
import { ButtonProps } from './Button.types'

/** The other props (type, disabled, aria-label…) reach the button too. */
export const Button = ({ color, font, size, children, ...props }: ButtonProps) => {
  return (
    <StyledButton color={color} font={font} size={size} {...props}>
      {children}
    </StyledButton>
  )
}
