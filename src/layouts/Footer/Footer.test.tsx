import { render, screen } from 'test-utils'
import { BrowserRouter } from 'react-router-dom'
import { Footer } from '.'

describe('Footer ', () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    )
  })

  it('renders without crashing', async () => {
    const footerElement = await screen.findByRole('contentinfo')

    expect(footerElement).toBeInTheDocument()
  })

  it('shows the years and the stack, then the joke line', async () => {
    expect(await screen.findByText('2021–2026 · React, TypeScript, Redux Toolkit, React Router, Formik, Emotion')).toBeInTheDocument()
    expect(screen.getByText(/the longest part of movie night is still choosing one/)).toBeInTheDocument()
  })

  it('links to the portfolio, the repository and the support page, and offers a contact form', async () => {
    expect(await screen.findByRole('link', { name: 'Portfolio' })).toHaveAttribute('href', 'https://mazsola739.github.io/mazsola739/')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/mazsola739/rikaflix')
    expect(screen.getByRole('link', { name: 'Sponsor me' })).toHaveAttribute('href', 'https://mazsola739.github.io/mazsola739/support/')
    expect(screen.getByRole('button', { name: 'Contact me' })).toBeInTheDocument()
  })
})
