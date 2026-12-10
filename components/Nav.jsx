import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/search', label: 'Search' },
  { href: '/ai', label: 'AI Helper' },
  { href: '/favorites', label: 'Favorites' },
  { href: '/about', label: 'About' },
  { href: '/health', label: 'Health' },
]

export default function Nav() {
  return (
    <header className="bg-brand text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-lg font-bold">RecipeMate</Link>
        <ul className="flex flex-wrap gap-4 text-sm">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:underline">{l.label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
