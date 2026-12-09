'use client'
import { useFavorites } from './useFavorites'

export default function FavoriteButton({ meal }) {
  const { ready, toggle, isFav } = useFavorites()
  const saved = ready && isFav(meal.id)
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggle(meal)}
      className="rounded border border-ink px-4 py-2 font-semibold hover:bg-accent/30"
    >
      {saved ? 'Remove from favorites' : 'Save to favorites'}
    </button>
  )
}
