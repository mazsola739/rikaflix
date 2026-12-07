import { InputField } from 'common'
import styled from '@emotion/styled'
import { phoneQuery } from 'styles/variables'

export const FormContainer = styled.div`
  width: 100%;
`

/**
 * Six columns on a wide screen, two on a phone: the short fields share a row.
 *
 *   title  title  title  title  type    type        phone:  title    title
 *   genre  genre  date   date   runtime rating              type     date
 *   poster poster poster backdrop …                         genre    genre
 *   tagline …                                               runtime  rating
 *   overview …                                              poster / backdrop / tagline / overview
 */
export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-template-areas:
    'title title title title type type'
    'genre genre date date runtime rating'
    'poster poster poster backdrop backdrop backdrop'
    'tagline tagline tagline tagline tagline tagline'
    'overview overview overview overview overview overview';
  column-gap: 20px;

  ${phoneQuery} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      'title title'
      'type date'
      'genre genre'
      'runtime rating'
      'poster poster'
      'backdrop backdrop'
      'tagline tagline'
      'overview overview';
    column-gap: 12px;
  }
`

export const FormCell = styled('div', { shouldForwardProp: prop => prop !== 'area' })<{ area: string }>`
  grid-area: ${({ area }) => area};

  min-width: 0;
`

export const StyledHttp = styled(InputField)`
  &::-webkit-input-placeholder {
    text-transform: lowercase;
  }
`
