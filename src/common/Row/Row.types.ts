/** Backgrounds of the logo tiles between the posters in the header rows. */
export type LogoTileVariant = 'red' | 'redStripes' | 'colorStripes' | 'white' | 'black'

export interface LogoTileStyleProps {
  variant: LogoTileVariant
}

export interface RowProps {
  /** One group of poster paths per logo tile. */
  posters: string[][]
}
