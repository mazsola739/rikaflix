import { render, screen } from 'test-utils'
import { Congrats } from '.'

describe('Congrats ', () => {
  beforeEach(() => {
    render(<Congrats closeModal={() => undefined} title="Test show" />)
  })

  it('names the show that was added', async () => {
    const messageElement = await screen.findByText(/has been added/i)

    expect(messageElement).toHaveTextContent('Test show has been added')
  })
  it('should have button', async () => {
    const buttonElement = await screen.findByRole('button')

    expect(buttonElement).toBeInTheDocument()
  })
})
