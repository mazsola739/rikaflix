import { css, keyframes } from '@emotion/react'
import styled from '@emotion/styled'
import { TILE_WIDTH } from 'common/Row/Row.utils'
import { darkJungleGreen } from 'styles/variables'
import { BackgroundProps, RowsProps, TrackProps } from './Background.types'

/** The blur reaches this far; the row content is this much taller at the top and bottom, and the soft edge is cut off. */
const BLUR_BLEED = 8

/*
 * The track holds the row twice, so moving it by half its width shows exactly what it started with:
 * the lap ends where the next one begins, without a jump. Only `transform` moves, on the GPU.
 */
const moveLeft = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
`

const moveRight = keyframes`
  from {
    transform: translate3d(-50%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
`

const positionMap = {
  top: '-100px',
  middle: '100px',
  bottom: '300px'
}

export const BackgroundWrapper = styled.div`
  position: relative;
  z-index: 0;

  overflow: hidden;

  height: 600px;

  /* What shows until the posters are ready: the page's own dark grey, so nothing flashes. */
  background: ${darkJungleGreen};
`

/** All three rows; they fade in together once their posters have loaded. */
export const Rows = styled.div<RowsProps>`
  position: absolute;
  inset: 0;

  opacity: ${({ isReady }) => (isReady ? 1 : 0)};
  transition: opacity 0.8s ease-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

/** A still, full-width window of one row; it cuts off the soft top and bottom edge of the blur. */
export const AnimatedRow = styled.div<BackgroundProps>(
  ({ position = 'middle' }) => css`
    position: absolute;
    top: ${positionMap[position]};
    left: 0;

    overflow: hidden;

    width: 100%;
    height: 200px;
  `
)

/** The moving part: two copies of the row side by side. Starts one tile left of the edge, so the blur's soft end stays out of sight. */
export const Track = styled.div<TrackProps>(
  ({ direction, duration }) => css`
    position: absolute;
    top: -${BLUR_BLEED}px;
    left: -${TILE_WIDTH}px;

    display: flex;

    height: calc(100% + ${2 * BLUR_BLEED}px);

    animation: ${direction === 'left' ? moveLeft : moveRight} ${duration}s linear infinite;
    will-change: transform;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `
)

/**
 * Blurred and darkened once, inside the moving layer: the browser paints it a single time and then only slides it,
 * instead of blurring the moving picture again on every frame.
 */
export const Blurred = styled.div`
  display: flex;
  flex-shrink: 0;

  height: 100%;

  filter: blur(3px) brightness(0.8);
`
