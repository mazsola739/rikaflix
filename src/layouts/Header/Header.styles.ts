import { PLUS_ICON } from 'assets'
import styled from '@emotion/styled'
import { darkJungleGreen, phoneQuery, tabletQuery } from 'styles/variables'

export const HeaderWrapper = styled.header`
  position: relative;

  overflow: hidden;

  height: 400px;
`

export const HeaderContainer = styled.div`
  position: absolute;
  z-index: 1;
  top: 0;

  width: 100%;
  height: 400px;

  /* The rows behind are blurred and darkened in common/Background (once, not on every frame like a backdrop-filter would). */
  background: linear-gradient(90deg, ${darkJungleGreen} 0%, ${darkJungleGreen} 1%, transparent 50%, ${darkJungleGreen} 99%, ${darkJungleGreen} 100%);
`

export const StyledPlus = styled(PLUS_ICON)`
  font-size: 15px;
`

export const HeaderSearchContainer = styled.div`
  padding: 0 120px 0 120px;

  ${tabletQuery} {
    padding: 0 40px;
  }

  ${phoneQuery} {
    padding: 0 16px;
  }
`

export const Heading = styled.h2`
  margin: 36px 0 28px;

  font-size: 30px;
  font-weight: 400;
  /* A dark halo keeps the red readable over the posters, even over the red logo tiles. */
  text-shadow:
    0 0 2px ${darkJungleGreen},
    0 1px 4px ${darkJungleGreen},
    0 0 16px ${darkJungleGreen + 'E6'};
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${tabletQuery} {
    font-size: 26px;
  }

  ${phoneQuery} {
    margin: 24px 0 18px;

    font-size: 20px;
  }
`
