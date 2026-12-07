import styled from '@emotion/styled'
import { watermelon } from 'styles/variables'

export const FormFieldContainer = styled.div`
  min-height: 112px;
  padding: 10px 0;
`

export const FormFieldLabelName = styled.h5`
  margin: 0 0 10px;

  font-size: 13px;
  font-weight: 600;
  font-style: normal;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: ${watermelon};
`

export const FormFieldError = styled.div`
  display: inline-block;

  margin-top: 8px;

  font-size: 13px;
  color: ${watermelon};
`
