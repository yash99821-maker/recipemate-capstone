import Image from 'next/image'
import { notFound } from 'next/navigation'
import FavoriteButton from '../../../components/FavoriteButton'

const API = process.env.NEXT_PUBLIC_API_BASE || 'https://www.themealdb.com/api/json/v1/1'

function getIngredients(meal) {
  const list = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    const qty = meal[`strMeasure${i}`]
    if (name && name.trim()) list.push(`${qty ? qty.trim() + ' ' : ''}${name.trim()}`)
  }
  return list
}

export default async function Recipe({ params }) {
  let meal = null
  try {
    const res = await fetch(`${API}/lookup.php?i=${encodeURIComponent(params.id)}`, { cache: 'no-store' })
    if (!res.ok) throw new Error('bad response')
    meal = (await res.json()).meals?.[0] ?? null
  } catch {
    return <p role="alert" className="font-semibold text-red-700">Could not load this recipe. Please try again.</p>
  }
  if (!meal) notFound()

  return (
    <article className="max-w-2xl">
      <h1 className="text-2xl font-bold sm:text-3xl">{meal.strMeal}</h1>
      <p className="mt-1 text-slate-600">{meal.strCategory} · {meal.strArea}</p>
      <Image src={meal.strMealThumb} alt={meal.strMeal} width={640} height={480} className="mt-4 w-full rounded-xl" priority />
      <div className="mt-4">
        <FavoriteButton meal={{ id: meal.idMeal, name: meal.strMeal, thumb: meal.strMealThumb, meta: `${meal.strCategory} · ${meal.strArea}` }} />
      </div>
      <h2 className="mt-6 text-xl font-bold">Ingredients</h2>
      <ul className="mt-2 list-disc pl-6">{getIngredients(meal).map((i) => <li key={i}>{i}</li>)}</ul>
      <h2 className="mt-6 text-xl font-bold">Instructions</h2>
      <p className="mt-2 whitespace-pre-line leading-relaxed">{meal.strInstructions}</p>
    </article>
  )
}
