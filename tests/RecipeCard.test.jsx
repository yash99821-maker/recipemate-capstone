import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import RecipeCard from '../components/RecipeCard'

describe('RecipeCard', () => {
  it('links to the recipe page and shows name and meta', () => {
    render(<RecipeCard id="52771" name="Spicy Arrabiata" thumb="a.jpg" meta="Vegetarian · Italian" />)
    expect(screen.getByRole('link')).toHaveAttribute('href', '/recipes/52771')
    expect(screen.getByText('Spicy Arrabiata')).toBeInTheDocument()
    expect(screen.getByText('Vegetarian · Italian')).toBeInTheDocument()
  })

  it('renders without meta', () => {
    render(<RecipeCard id="1" name="Soup" thumb="s.jpg" />)
    expect(screen.getByText('Soup')).toBeInTheDocument()
  })
})
