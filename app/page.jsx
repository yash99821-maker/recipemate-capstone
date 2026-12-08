import Image from 'next/image'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_API_BASE || 'https://www.themealdb.com/api/json/v1/1'

async function getMeals() {
  try {
    const res = await fetch(`${API}/search.php?s=chicken`, { next: { revalidate: 3600 } })
    if (!res.ok) return []
    const data = await res.json()
    return (data.meals || []).slice(0, 9)
  } catch {
    return []
  }
}

export default async function Home() {
  const meals = await getMeals()
  const hero = meals.slice(0, 3)
  const featured = meals.slice(3, 9)

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">What are we cooking today?</h1>
          <p className="mt-4 max-w-prose text-slate-600">
            Search recipes, save your favorites, and soon get AI help turning the ingredients you
            already have into a meal.
          </p>
          <Link href="/search" className="mt-6 inline-block rounded bg-brand px-6 py-3 font-semibold text-white hover:opacity-90">
            Find a recipe
          </Link>
        </div>

        {hero.length === 3 && (
          <div className="grid grid-cols-2 gap-3">
            <div className="group row-span-2 overflow-hidden rounded-xl">
              <Image src={hero[0].strMealThumb} alt={hero[0].strMeal} width={500} height={500}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105" priority />
            </div>
            {hero.slice(1).map((m) => (
              <div key={m.idMeal} className="group overflow-hidden rounded-xl">
                <Image src={m.strMealThumb} alt={m.strMeal} width={300} height={300}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>
        )}
      </section>

      {featured.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">Featured recipes</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((m) => (
              <Link key={m.idMeal} href={`/recipes/${m.idMeal}`} className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="overflow-hidden">
                  <Image src={m.strMealThumb} alt={m.strMeal} width={400} height={300}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{m.strMeal}</h3>
                  <p className="text-sm text-slate-600">{m.strCategory} · {m.strArea}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}