'use client'
import { useCallback, useEffect, useState } from 'react'

const KEY = 'recipemate-favorites'

export function useFavorites() {
  const [favs, setFavs] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem(KEY) || '[]'))
    } catch {
      setFavs([])
    }
    setReady(true)
  }, [])

  const toggle = useCallback((meal) => {
    setFavs((prev) => {
      const next = prev.some((f) => f.id === meal.id)
        ? prev.filter((f) => f.id !== meal.id)
        : [...prev, meal]
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  return { favs, ready, toggle, isFav: (id) => favs.some((f) => f.id === id) }
}
