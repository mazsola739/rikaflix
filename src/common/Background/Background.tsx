import { Row } from 'common/Row'
import { getAllPosters, pickRowPosters, ROW_WIDTH } from 'common/Row/Row.utils'
import { useShowContext } from 'helper'
import { memo, useEffect, useState } from 'react'
import { smallPosterUrl } from 'utils'
import { AnimatedRow, BackgroundWrapper, Blurred, Rows, Track } from './Background.styles'
import { BackgroundProps } from './Background.types'

/** The three rows; `time` was the old lap time for 4740 px, kept so the rows move at the same speed as before. */
const ROWS: (Required<BackgroundProps> & { time: number })[] = [
  { position: 'top', direction: 'left', time: 60 },
  { position: 'middle', direction: 'right', time: 40 },
  { position: 'bottom', direction: 'left', time: 50 }
]

/** On a slow connection the rows still appear after this long, posters loaded or not. */
const PRELOAD_TIMEOUT = 3000

// Kept for the whole visit: coming back to the home page shows the same posters, already loaded, without a fade.
let keptPosters: string[][][] | undefined
let isLoaded = false

/** Resolves when the image is loaded and decoded (or failed: the row should not wait for a broken one). */
const preload = (src: string) =>
  new Promise<void>(resolve => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve()
    image.onerror = () => resolve()
    image.src = src
    image.decode?.().then(
      () => resolve(),
      () => resolve()
    )
  })

export const Background = memo(() => {
  const { allShowOfType } = useShowContext()
  const [rows] = useState(() => {
    if (!keptPosters) {
      const posters = getAllPosters(allShowOfType)
      const picked = ROWS.map(() => pickRowPosters(posters))
      if (posters.length) keptPosters = picked
      return picked
    }
    return keptPosters
  })
  const [isReady, setIsReady] = useState(isLoaded)

  useEffect(() => {
    if (isReady) return
    let isCancelled = false
    const show = () => {
      if (isCancelled) return
      isLoaded = true
      setIsReady(true)
    }
    const timer = setTimeout(show, PRELOAD_TIMEOUT)
    const urls = [...new Set(rows.flat(2).map(smallPosterUrl))]
    Promise.all(urls.map(preload)).then(show)
    return () => {
      isCancelled = true
      clearTimeout(timer)
    }
  }, [rows, isReady])

  return (
    // Decorative: the scrolling posters and logos carry no information.
    <BackgroundWrapper aria-hidden="true">
      <Rows isReady={isReady}>
        {ROWS.map(({ position, direction, time }, index) => (
          <AnimatedRow key={position} position={position}>
            <Track direction={direction} duration={(time * ROW_WIDTH) / 4740}>
              <Blurred>
                <Row posters={rows[index]} />
                <Row posters={rows[index]} />
              </Blurred>
            </Track>
          </AnimatedRow>
        ))}
      </Rows>
    </BackgroundWrapper>
  )
})
Background.displayName = 'Background'
