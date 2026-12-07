import userEvent from '@testing-library/user-event'
import { render, screen } from 'test-utils'
import { Sort } from '.'

describe('Sort ', () => {
  it('renders without crashing', async () => {
    render(<Sort changeMovieSorting={() => undefined} />)

    expect(await screen.findByText(/sort by/i)).toBeInTheDocument()
  })

  it('offers three fields, and a button that turns the direction around', async () => {
    const changeSorting = vi.fn()
    render(<Sort changeMovieSorting={changeSorting} />)

    await userEvent.click(await screen.findByRole('button', { name: /sort by release date/i }))
    expect(screen.getAllByRole('option')).toHaveLength(3)

    await userEvent.click(screen.getByRole('button', { name: 'Title' }))
    expect(changeSorting).toHaveBeenLastCalledWith('Title asc')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /a to z, click to reverse/i }))
    expect(changeSorting).toHaveBeenLastCalledWith('Title desc')
  })

  it('turns the direction around when the chosen field is picked again', async () => {
    const changeSorting = vi.fn()
    render(<Sort changeMovieSorting={changeSorting} />)

    await userEvent.click(await screen.findByRole('button', { name: /sort by release date/i }))
    await userEvent.click(screen.getByRole('button', { name: 'Release date' }))

    expect(changeSorting).toHaveBeenLastCalledWith('Release date asc')
  })
})
