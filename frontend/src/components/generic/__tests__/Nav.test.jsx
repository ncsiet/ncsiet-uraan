import { render, screen } from '@testing-library/react'
import Nav from '../Nav'

describe('Nav Component', () => {
  it('renders navigation links', () => {
    render(<Nav />)

    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
    expect(screen.getByText('Mission')).toBeInTheDocument()
  })

  it('has correct href attributes', () => {
    render(<Nav />)

    const homeLink = screen.getByText('Home').closest('a')
    const contactLink = screen.getByText('Contact Us').closest('a')
    const missionLink = screen.getByText('Mission').closest('a')

    expect(homeLink).toHaveAttribute('href', '/')
    expect(contactLink).toHaveAttribute('href', '/contact')
    expect(missionLink).toHaveAttribute('href', '/mission')
  })

  it('renders as a nav element', () => {
    const { container } = render(<Nav />)

    expect(container.querySelector('nav')).toBeInTheDocument()
  })
})
