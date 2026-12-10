import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import FavoriteButton from '../components/FavoriteButton'

const KEY = 'recipemate-favorites'
const meal = { id: '1', name: 'Pasta', thumb: 'pasta.jpg', meta: 'Main · Italian' }

beforeEach(() => localStorage.clear())

describe('FavoriteButton', () => {
  it('starts unsaved and not pressed', () => {
    render(<FavoriteButton meal={meal} />)
    expect(screen.getByRole('button', { name: /save to favorites/i })).toHaveAttribute('aria-pressed', 'false')
  })

  it('saves and removes a recipe and keeps localStorage in sync', async () => {
    const user = userEvent.setup()
    render(<FavoriteButton meal={meal} />)
    await user.click(screen.getByRole('button', { name: /save to favorites/i }))
    const remove = screen.getByRole('button', { name: /remove from favorites/i })
    expect(remove).toHaveAttribute('aria-pressed', 'true')
    expect(JSON.parse(localStorage.getItem(KEY))).toHaveLength(1)
    await user.click(remove)
    expect(JSON.parse(localStorage.getItem(KEY))).toHaveLength(0)
  })

  it('shows the saved state when the recipe is already in storage', async () => {
    localStorage.setItem(KEY, JSON.stringify([meal]))
    render(<FavoriteButton meal={meal} />)
    expect(await screen.findByRole('button', { name: /remove from favorites/i })).toBeInTheDocument()
  })

  it('does not crash when storage holds invalid JSON', () => {
    localStorage.setItem(KEY, '{not json')
    render(<FavoriteButton meal={meal} />)
    expect(screen.getByRole('button', { name: /save to favorites/i })).toBeInTheDocument()
  })
})
