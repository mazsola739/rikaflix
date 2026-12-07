import { render, screen } from 'test-utils'
import { Filter } from '.'

describe('Filter ', () => {
  beforeEach(() => {
    render(<Filter />)
  })

  it('renders without crashing', async () => {
    const filterElement = await screen.findByText(/all/i)

    expect(filterElement).toBeInTheDocument()
  })
})

describe('Filter genres', () => {
  it('marks the genre that is picked, and no longer "All"', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    render(<Filter />)

    await userEvent.click(await screen.findByText('Drama'))

    expect(screen.getByRole('radio', { name: 'Drama' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'All' })).not.toBeChecked()
  })
})
