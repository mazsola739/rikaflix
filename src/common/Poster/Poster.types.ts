export interface PosterProps {
  data: string
  title: string
  /** Load at once (the detail page's poster), not only when scrolled near (the cards). */
  eager?: boolean
}
