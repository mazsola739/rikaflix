import { arrangeGenres, countFittingGenres, GENRE_GAP } from './Filter.utils'

describe('countFittingGenres', () => {
  // Five genres, 100px each: all of them need 5 × 100 + 4 gaps.
  const widths = [100, 100, 100, 100, 100]
  const allFive = 500 + 4 * GENRE_GAP
  const moreWidth = 90

  it('shows every genre, without "...more", when they all fit', () => {
    expect(countFittingGenres(widths, allFive, moreWidth, 7)).toBe(5)
  })

  it('keeps room for "...more" when some genres do not fit', () => {
    // 3 genres + "...more" need 300 + 2 gaps + 1 gap + 90.
    expect(countFittingGenres(widths, 300 + 3 * GENRE_GAP + moreWidth, moreWidth, 7)).toBe(3)
    expect(countFittingGenres(widths, 300 + 3 * GENRE_GAP + moreWidth - 1, moreWidth, 7)).toBe(2)
  })

  it('never shows more than the maximum', () => {
    expect(countFittingGenres(widths, 10_000, moreWidth, 3)).toBe(3)
  })

  it('always shows at least one genre', () => {
    expect(countFittingGenres(widths, 50, moreWidth, 7)).toBe(1)
  })
})

describe('arrangeGenres', () => {
  const genres = ['All', 'Action', 'Drama', 'Comedy', 'Musical']
  // Every genre is 100px wide; "...more" is 90px.
  const measure = () => 100
  const room = (count: number) => count * 100 + count * GENRE_GAP + 90

  it('keeps the order when the selected genre is in the row', () => {
    expect(arrangeGenres(genres, 'Drama', measure, room(3), 90, 7)).toEqual({ shown: ['All', 'Action', 'Drama'], hidden: ['Comedy', 'Musical'] })
  })

  it('brings a genre picked under "...more" into the last place of the row', () => {
    expect(arrangeGenres(genres, 'Musical', measure, room(3), 90, 7)).toEqual({ shown: ['All', 'Action', 'Musical'], hidden: ['Drama', 'Comedy'] })
  })

  it('moves it further forward when its name is longer', () => {
    const wide = (genre: string) => (genre === 'Musical' ? 180 : 100)
    // All + Action + Musical (100 + 100 + 180) don't fit in the room of 3 × 100: Musical takes the second place.
    expect(arrangeGenres(genres, 'Musical', wide, room(3), 90, 7).shown).toEqual(['All', 'Musical'])
  })
})
