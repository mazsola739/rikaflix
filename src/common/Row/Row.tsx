import { LogoMark } from 'common/LogoMark'
import { Fragment, memo } from 'react'
import { imageUrl, smallPosterUrl } from 'utils'
import { LogoTile, RowPoster } from './Row.styles'
import { RowProps } from './Row.types'
import { LOGO_TILES } from './Row.utils'

/** One copy of a header row: a logo tile, then its group of posters, five times. Re-renders only when the posters change. */
export const Row = memo(({ posters }: RowProps) => (
  <>
    {LOGO_TILES.map((variant, group) => (
      <Fragment key={variant}>
        <LogoTile variant={variant}>
          <LogoMark color={variant === 'red' ? 'white' : 'red'} width={88} />
        </LogoTile>
        {(posters[group] ?? []).map((poster, index) => (
          <RowPoster
            key={index}
            src={smallPosterUrl(poster)}
            alt=""
            width="132"
            height="200"
            loading="eager"
            decoding="async"
            draggable={false}
            // No small copy (e.g. a poster added by hand): fall back to the full-size one.
            onError={event => {
              const full = imageUrl(poster)
              if (!event.currentTarget.src.endsWith(full)) event.currentTarget.src = full
            }}
          />
        ))}
      </Fragment>
    ))}
  </>
))
Row.displayName = 'Row'
