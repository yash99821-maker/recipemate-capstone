import RecipeCard from '../../components/RecipeCard'

const API = process.env.NEXT_PUBLIC_API_BASE || 'https://www.themealdb.com/api/json/v1/1'
export const metadata = { title: 'Search | RecipeMate' }

export default async function Search({ searchParams }) {
  const q = (searchParams?.q || '').trim()
  let meals = []
  let error = false

  if (q) {
    try {
      const res = await fetch(`${API}/search.php?s=${encodeURIComponent(q)}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('bad response')
      meals = (await res.json()).meals || []
    } catch {
      error = true
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Search recipes</h1>
      <form action="/search" method="get" role="search" className="mt-4 flex gap-2">
        <label htmlFor="q" className="sr-only">Dish name</label>
        <input id="q" name="q" defaultValue={q} placeholder="e.g. pasta"
          className="flex-1 rounded border-2 border-slate-300 px-3 py-2" />
        <button type="submit" className="rounded bg-brand px-5 py-2 font-semibold text-white">Search</button>
      </form>

      {error && <p role="alert" className="mt-6 font-semibold text-red-700">Could not load recipes. Please try again.</p>}
      {!error && q && meals.length === 0 && <p className="mt-6">No recipes found for "{q}". Try another dish name.</p>}
      {!q && <p className="mt-6 text-slate-600">Type a dish name and press Search.</p>}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {meals.map((m) => (
          <RecipeCard key={m.idMeal} id={m.idMeal} name={m.strMeal} thumb={m.strMealThumb} meta={`${m.strCategory} · ${m.strArea}`} />
        ))}
      </div>
    </section>
  )
}
