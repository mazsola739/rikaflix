import userEvent from '@testing-library/user-event'
// No providers: the dialog needs no store, and ShowProvider waits for the data first.
import { render, screen } from '@testing-library/react'
import { ContactDialog } from './ContactDialog'

const fillAndSend = async () => {
  const user = userEvent.setup()
  render(<ContactDialog />)
  await user.click(screen.getByRole('button', { name: 'Contact me' }))
  await user.type(screen.getByLabelText('Name'), 'Rika')
  await user.type(screen.getByLabelText('E-mail'), 'rika@example.com')
  await user.type(screen.getByLabelText('Message'), 'Hello from Rikaflix!')
  await user.click(screen.getByRole('button', { name: 'Send message' }))
}

describe('ContactDialog', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('opens with its title and intro', async () => {
    render(<ContactDialog />)
    await userEvent.click(screen.getByRole('button', { name: 'Contact me' }))

    expect(screen.getByRole('dialog', { name: 'Drop me a line' })).toBeInTheDocument()
    expect(screen.getByText("A question, an idea or just a hello – my inbox isn't picky.")).toBeInTheDocument()
  })

  it('sends the message through Web3Forms and thanks for it', async () => {
    const post = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }))

    await fillAndSend()

    expect(await screen.findByText(/Your message is on its way/)).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('https://api.web3forms.com/submit', expect.objectContaining({ method: 'POST' }))
    const body = JSON.parse(String(post.mock.calls[0][1]?.body))
    expect(body).toMatchObject({
      name: 'Rika',
      email: 'rika@example.com',
      message: 'Hello from Rikaflix!',
      subject: 'Rikaflix: a message from Rika',
      from_name: 'Rikaflix contact form'
    })
  })

  it('says so when the message could not be sent', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'))

    await fillAndSend()

    expect(await screen.findByText(/couldn't be sent/)).toBeInTheDocument()
  })
})
