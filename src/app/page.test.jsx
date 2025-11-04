import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Home from './page.jsx'

describe('Home Page', () => {
  it('renders welcome message', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', {
      name: /welcome to pde application ui/i,
    })

    expect(heading).toBeInTheDocument()
  })

  it('renders description text', () => {
    render(<Home />)

    const description = screen.getByText(/start building your application here/i)

    expect(description).toBeInTheDocument()
  })
})
