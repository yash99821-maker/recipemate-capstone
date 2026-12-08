import './globals.css'
import Nav from '../components/Nav'

export const metadata = {
  title: 'RecipeMate',
  description: 'Find recipes and get AI cooking help',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface font-sans text-ink">
        <Nav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
