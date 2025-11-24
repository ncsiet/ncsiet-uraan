import { render, screen } from '@testing-library/react'
import Mission from '../page'

describe('Mission Page', () => {
  it('renders the mission heading', () => {
    render(<Mission />)

    const heading = screen.getByRole('heading', { name: /mission/i })
    expect(heading).toBeInTheDocument()
  })

  it('has correct heading level (h1)', () => {
    render(<Mission />)

    const heading = screen.getByRole('heading', { name: /mission/i })
    expect(heading.tagName).toBe('H1')
  })

  it('applies correct styling classes', () => {
    render(<Mission />)

    const heading = screen.getByRole('heading', { name: /mission/i })
    expect(heading).toHaveClass('text-4xl', 'font-bold')
  })
})
