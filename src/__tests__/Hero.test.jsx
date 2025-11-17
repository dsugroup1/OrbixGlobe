import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '../components/Hero'
import { BrowserRouter } from 'react-router-dom'

describe('Hero Component', () => {
  it('renders the main headline', () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    )
    
    expect(screen.getByText(/Trade Smarter with/i)).toBeInTheDocument()
    expect(screen.getByText(/Next-Gen Intelligence/i)).toBeInTheDocument()
  })

  it('displays trust indicators with correct stats', () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    )
    
    expect(screen.getByText('$24B+')).toBeInTheDocument()
    expect(screen.getByText('150K+')).toBeInTheDocument()
    expect(screen.getByText('99.9%')).toBeInTheDocument()
    expect(screen.getByText('<10ms')).toBeInTheDocument()
  })

  it('renders CTA buttons', () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    )
    
    const getStartedButton = screen.getByText('Get Started Free')
    const viewMarketsButton = screen.getByText('View Markets')
    
    expect(getStartedButton).toBeInTheDocument()
    expect(viewMarketsButton).toBeInTheDocument()
  })
})
