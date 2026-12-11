import Image from 'next/image'
import Link from 'next/link'

export default function RecipeCard({ id, name, thumb, meta }) {
  return (
    <Link href={`/recipes/${id}`} className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-hidden">
        <Image src={thumb} alt="" width={400} height={300}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>
        {meta && <p className="text-sm text-slate-600">{meta}</p>}
      </div>
    </Link>
  )
}
