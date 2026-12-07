import { render, screen } from 'test-utils'
import { Row } from '.'
import { getRandomPoster, LOGO_TILES, pickRowPosters, POSTERS_PER_TILE } from './Row.utils'

describe('Row ', () => {
  it('starts every group of posters with an R logo tile', async () => {
    render(<Row posters={pickRowPosters(['images/posters/a.jpg', 'images/posters/b.jpg'])} />)

    expect(await screen.findAllByRole('img', { name: 'Rikaflix' })).toHaveLength(5)
  })

  it('uses the small WebP copies of local posters (also for an old .jpg path)', async () => {
    const { container } = render(<Row posters={[['images/posters/a.webp', 'images/posters/b.jpg']]} />)

    await screen.findAllByRole('img', { name: 'Rikaflix' })
    expect(container.querySelector('img[src$="images/posters-small/a.webp"]')).toBeInTheDocument()
    expect(container.querySelector('img[src$="images/posters-small/b.webp"]')).toBeInTheDocument()
  })
})

describe('getRandomPoster ', () => {
  it('always gives the asked number of posters, different ones while there are enough', () => {
    const posters = Array.from({ length: 20 }, (_, i) => `p${i}.jpg`)
    const picked = getRandomPoster(posters, 8)

    expect(picked).toHaveLength(8)
    expect(new Set(picked).size).toBe(8)
  })

  it('repeats posters when the list is short, so the row keeps its width', () => {
    expect(getRandomPoster(['a.jpg', 'a.jpg', 'b.jpg'], 5)).toHaveLength(5)
    expect(getRandomPoster([], 5)).toEqual([])
  })

  it('fills a whole row', () => {
    const rows = pickRowPosters(['a.jpg', 'b.jpg'])

    expect(rows).toHaveLength(LOGO_TILES.length)
    rows.forEach(group => expect(group).toHaveLength(POSTERS_PER_TILE))
  })
})
