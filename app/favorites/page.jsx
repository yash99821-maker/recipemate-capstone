'use client'
import RecipeCard from '../../components/RecipeCard'
import { useFavorites } from '../../components/useFavorites'

export default function Favorites() {
  const { favs, ready, toggle } = useFavorites()

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Favorites</h1>
      {!ready && <p role="status" className="mt-4 text-slate-600">Loading...</p>}
      {ready && favs.length === 0 && <p className="mt-4 text-slate-600">No favorites yet. Open a recipe and press "Save to favorites".</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {favs.map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <RecipeCard id={f.id} name={f.name} thumb={f.thumb} meta={f.meta} />
            <button type="button" onClick={() => toggle(f)} className="self-start rounded border border-ink px-3 py-1 text-sm">
              Remove {f.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
