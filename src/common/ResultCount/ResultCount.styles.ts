import styled from '@emotion/styled'
import { phoneQuery } from 'styles/variables'

export const ResultCountContainer = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;

  height: 36px;

  font-size: 16px;

  ${phoneQuery} {
    font-size: 14px;
  }
`

export const Count = styled.p`
  display: inline;

  margin: 0;

  font-weight: 600;
`

export const Found = styled.p`
  display: inline;

  margin: 0;
`
