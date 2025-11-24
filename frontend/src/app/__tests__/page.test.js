import { render, screen } from '@testing-library/react'
import Home from '../page'

describe('Home Page', () => {
  it('renders the home heading', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', { name: /home/i })
    expect(heading).toBeInTheDocument()
  })

  it('has correct heading level (h1)', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', { name: /home/i })
    expect(heading.tagName).toBe('H1')
  })

  it('applies correct styling classes', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', { name: /home/i })
    expect(heading).toHaveClass('text-4xl', 'font-bold')
  })
})
