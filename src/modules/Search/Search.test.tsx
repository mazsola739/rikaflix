import userEvent from '@testing-library/user-event'
import { useShowContext } from 'helper'
import { render, screen } from 'test-utils'
import { Search } from '.'

/** Shows the title the list is filtered by. */
const SearchedTitle = () => <output>{useShowContext().showsProps.title ?? ''}</output>

describe('SearchBar ', () => {
  beforeEach(() => {
    render(
      <>
        <Search />
        <SearchedTitle />
      </>
    )
  })

  it('renders without crashing', async () => {
    const searchBarElement = await screen.findByRole('form')

    expect(searchBarElement).toBeInTheDocument()
  })

  it('searches with the button, and shows every show again as soon as the field is emptied', async () => {
    const field = await screen.findByRole('searchbox')

    await userEvent.type(field, 'iron')
    expect(screen.getByRole('status')).toHaveTextContent('')

    await userEvent.click(screen.getByRole('button', { name: /search/i }))
    expect(screen.getByRole('status')).toHaveTextContent('iron')

    await userEvent.clear(field)
    expect(screen.getByRole('status')).toHaveTextContent('')
  })
})
