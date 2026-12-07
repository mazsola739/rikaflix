import styled from '@emotion/styled'
import { phoneQuery, watermelon } from 'styles/variables'

/** A label, its field, and room under it for the error, so nothing jumps when one shows up. */
export const FormFieldContainer = styled.div`
  position: relative;

  padding-bottom: 18px;

  ${phoneQuery} {
    padding-bottom: 16px;
  }
`

export const FormFieldLabelName = styled.span`
  display: block;

  margin: 0 0 6px;

  font-size: 12px;
  font-weight: 600;
  font-style: normal;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: ${watermelon};

  ${phoneQuery} {
    margin-bottom: 4px;

    font-size: 11px;
  }
`

export const FormFieldError = styled.div`
  position: absolute;
  bottom: 2px;
  left: 0;

  overflow: hidden;

  max-width: 100%;

  font-size: 11px;
  line-height: 14px;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: ${watermelon};
`
