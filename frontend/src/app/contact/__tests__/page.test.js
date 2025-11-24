import { render, screen } from '@testing-library/react'
import Contact from '../page'

describe('Contact Page', () => {
  it('renders the contact us heading', () => {
    render(<Contact />)

    const heading = screen.getByRole('heading', { name: /contact us/i })
    expect(heading).toBeInTheDocument()
  })

  it('has correct heading level (h1)', () => {
    render(<Contact />)

    const heading = screen.getByRole('heading', { name: /contact us/i })
    expect(heading.tagName).toBe('H1')
  })

  it('applies correct styling classes', () => {
    render(<Contact />)

    const heading = screen.getByRole('heading', { name: /contact us/i })
    expect(heading).toHaveClass('text-4xl', 'font-bold')
  })
})
