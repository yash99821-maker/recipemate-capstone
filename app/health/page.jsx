// Server Component: data is fetched on the server at request time.
const API = process.env.NEXT_PUBLIC_API_BASE || 'https://www.themealdb.com/api/json/v1/1'

export const metadata = { title: 'Health | RecipeMate' }

export default async function Health() {
  let status = 'ok'
  let meal = null
  try {
    const res = await fetch(`${API}/random.php`, { cache: 'no-store' })
    if (!res.ok) throw new Error('bad response')
    const data = await res.json()
    meal = data.meals?.[0] ?? null
  } catch {
    status = 'error'
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Health check</h1>
      <p className="mt-3">API status: <strong className={status === 'ok' ? 'text-green-700' : 'text-red-700'}>{status}</strong></p>
      {meal && (
        <p className="mt-2">Fetched sample recipe: <strong>{meal.strMeal}</strong> ({meal.strCategory})</p>
      )}
      <p className="mt-2 text-sm text-slate-600">Checked at {new Date().toISOString()}</p>
    </section>
  )
}
