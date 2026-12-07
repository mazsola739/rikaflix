import { imageUrl, posterSources, smallPosterUrl } from './imageUrl'

describe('image urls', () => {
  it('serves local images from the base url, old .jpg paths as their WebP copy', () => {
    expect(imageUrl('images/backdrops/abc.webp')).toBe('/images/backdrops/abc.webp')
    expect(imageUrl('images/posters/abc.jpg')).toBe('/images/posters/abc.webp')
    expect(imageUrl('https://example.com/poster.jpg')).toBe('https://example.com/poster.jpg')
  })

  it('uses the 185 px copy in the header rows', () => {
    expect(smallPosterUrl('images/posters/abc.webp')).toBe('/images/posters-small/abc.webp')
  })

  it('offers a 342 px and a 500 px poster to the cards', () => {
    expect(posterSources('images/posters/abc.webp')).toEqual({
      src: '/images/posters/abc.webp',
      srcSet: '/images/posters-342/abc.webp 342w, /images/posters/abc.webp 500w'
    })
    expect(posterSources('https://image.tmdb.org/t/p/original/xyz.jpg')).toEqual({
      src: 'https://image.tmdb.org/t/p/w500/xyz.jpg',
      srcSet: 'https://image.tmdb.org/t/p/w342/xyz.jpg 342w, https://image.tmdb.org/t/p/w500/xyz.jpg 500w'
    })
  })

  it("leaves other people's image urls alone", () => {
    expect(posterSources('https://example.com/poster.png')).toEqual({ src: 'https://example.com/poster.png' })
  })
})
