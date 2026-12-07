export const Labels = {
  BACKGROUND_URL: 'backdrop url',
  BACKGROUNDURL: 'backgroundUrl',
  GENRE: 'genre',
  IMAGE_URL: 'poster url',
  IMAGEURL: 'posterUrl',
  MEDIA_TYPE: 'media type',
  MEDIATYPE: 'typeOfShow',
  OVERVIEW: 'overview',
  RATING: 'rating',
  RELEASE_DATE: 'release date',
  RELEASEDATE: 'releaseDate',
  RUNTIME: 'runtime',
  TAGLINE: 'tagline',
  TITLE: 'title'
} as const

export const Placeholders = {
  DESCRIPTION: 'Movie description',
  HTTP: 'https://',
  MEDIA_CHOOSE: 'Movie or TV show',
  /** On a phone the type field is half as wide: the long hint would be cut. */
  MEDIA_CHOOSE_SHORT: 'Movie or TV',
  MINUTES: 'Minutes',
  MEDIA_TITLE: 'Show title',
  SELECT_DATE: 'Select Date',
  SELECT_GENRE: 'Select Genre'
} as const
