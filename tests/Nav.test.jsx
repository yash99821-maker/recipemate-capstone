import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Nav from '../components/Nav'
import Placeholder from '../components/Placeholder'

describe('Nav', () => {
  it('has links to every main screen', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'AI Helper' })).toHaveAttribute('href', '/ai')
    expect(screen.getByRole('link', { name: 'Search' })).toHaveAttribute('href', '/search')
    expect(screen.getByRole('link', { name: 'Favorites' })).toHaveAttribute('href', '/favorites')
  })
})

describe('Placeholder', () => {
  it('shows the title and text', () => {
    render(<Placeholder title="About">Some text</Placeholder>)
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByText('Some text')).toBeInTheDocument()
  })
})
