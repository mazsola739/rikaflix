import { FormField } from 'common'
import { FieldHookConfig, useField } from 'formik'
import { StyledInput } from './InputField.styles'
import { InputFieldProps } from './InputField.types'

export const InputField = ({ labelName, selectValues, ...props }: FieldHookConfig<string> & InputFieldProps) => {
  const [field] = useField(props)
  const color = !selectValues.length ? 'blurred' : 'white'
  // The rest (placeholder, type, step, onFocus…) reaches the input too; Formik's onBlur runs before the field's own.
  const { onBlur, ...inputProps } = props as React.InputHTMLAttributes<HTMLInputElement>

  return (
    <FormField labelName={labelName} name={field.name}>
      <StyledInput
        colorVariant={color}
        {...inputProps}
        {...field}
        onBlur={event => {
          field.onBlur(event)
          onBlur?.(event)
        }}
      />
    </FormField>
  )
}
