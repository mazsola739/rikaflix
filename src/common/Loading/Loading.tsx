import { LogoMark } from 'common/LogoMark'
import { useEffect, useRef, useState } from 'react'
import { EXIT_MS, LoadingBar, LoadingBarFill, LoadingMark, LoadingOverlay, LoadingPercent, LoadingProgress } from './Loading.styles'
import { LoadingProps } from './Loading.types'

/**
 * The counter's road to 100 %, like a real page load: a quick start, a stall at 39, a slow crawl
 * to 42 and a second stall there (my two favourite numbers), then a sudden rush to the end.
 * Each stop is [time in ms, percent]; between two stops the counter eases from one to the other.
 */
const STOPS: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [750, 39],
  [1350, 39],
  [1800, 42],
  [2250, 42],
  [2750, 100],
]
const COUNT_MS = STOPS[STOPS.length - 1][0]
/** Pause at 100 % before the exit starts. */
const HOLD_MS = 250

/** Eases out, so each stretch starts fast and settles into its stop. */
const easeOut = (t: number) => 1 - (1 - t) ** 2

/** Where the counter stands after `ms` milliseconds. */
const percentAt = (ms: number) => {
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, p1] = STOPS[i]
    if (ms < t1) {
      const [t0, p0] = STOPS[i - 1]
      return Math.floor(p0 + (p1 - p0) * easeOut((ms - t0) / (t1 - t0)))
    }
  }
  return 100
}

/**
 * The intro screen: the Rikaflix R draws itself while a counter runs to 100 % (with a stall or two),
 * then the screen zooms into the R and fades out. It waits at 99 % until
 * `isReady` is true, so it never claims to be done before the data is.
 */
export const Loading = ({ isReady = true, onFinished }: LoadingProps) => {
  const [progress, setProgress] = useState(0)
  const [isLeaving, setIsLeaving] = useState(false)

  // Read inside the animation loop and the timers, which must not restart when these change.
  const isReadyRef = useRef(isReady)
  const onFinishedRef = useRef(onFinished)
  useEffect(() => {
    isReadyRef.current = isReady
    onFinishedRef.current = onFinished
  }, [isReady, onFinished])

  useEffect(() => {
    // The clock starts at the first frame, i.e. when the page is actually visible: in a background
    // tab neither frames nor the R's CSS animation run, so the two stay in step.
    let start: number | undefined
    let frame = 0
    const tick = () => {
      // performance.now() rather than the rAF timestamp: one clock for start and now (also in tests).
      const now = performance.now()
      start ??= now
      const counted = percentAt(Math.min(COUNT_MS, now - start))
      const value = isReadyRef.current ? counted : Math.min(counted, 99)
      setProgress(value)
      if (value < 100) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const isDone = progress === 100
  useEffect(() => {
    if (!isDone) return
    const leave = setTimeout(() => setIsLeaving(true), HOLD_MS)
    const finish = setTimeout(() => onFinishedRef.current?.(), HOLD_MS + EXIT_MS)
    return () => {
      clearTimeout(leave)
      clearTimeout(finish)
    }
  }, [isDone])

  return (
    <LoadingOverlay role="progressbar" aria-label="Loading Rikaflix" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} isLeaving={isLeaving}>
      <LoadingMark isLeaving={isLeaving}>
        <LogoMark animated width={110} />
      </LoadingMark>
      <LoadingProgress>
        <LoadingBar>
          <LoadingBarFill style={{ width: `${progress}%` }} />
        </LoadingBar>
        <LoadingPercent>{progress} %</LoadingPercent>
      </LoadingProgress>
    </LoadingOverlay>
  )
}
