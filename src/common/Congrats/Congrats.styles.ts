import { CHECK_ICON } from 'assets'
import styled from '@emotion/styled'
import { white, watermelon, phoneQuery } from 'styles/variables'

export const CongratsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding-bottom: 8px;

  font-size: 16px;
  font-style: normal;
  color: ${white};
`

export const CongratsIconHolder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  width: 60px;
  height: 60px;

  background-color: ${watermelon};
`

export const StyledCheck = styled(CHECK_ICON)`
  font-size: 40px;
  color: ${white};
`

export const CongratsText = styled.p`
  margin: 20px 0 0;

  color: ${watermelon};
  font-size: 22px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-align: center;

  ${phoneQuery} {
    font-size: 18px;
  }
`
export const CongratsMessage = styled.p`
  opacity: 0.9;

  margin: 12px 0 20px;
  padding: 0;

  font-weight: 400;
  text-align: center;
`
