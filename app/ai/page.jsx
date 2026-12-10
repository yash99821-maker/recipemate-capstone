'use client'
import { useState } from 'react'
import RecipeCard from '../../components/RecipeCard'

export default function AiHelper() {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | done | error
  const [result, setResult] = useState(null)
  const [message, setMessage] = useState('')

  async function submit(e) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: text }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed')
      setResult(data)
      setStatus('done')
    } catch (err) {
      setMessage(err.message)
      setStatus('error')
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">AI recipe helper</h1>
      <p className="mt-2 text-slate-600">List the ingredients you have, separated by commas.</p>
      <form onSubmit={submit} className="mt-4 flex gap-2">
        <label htmlFor="ing" className="sr-only">Ingredients</label>
        <input id="ing" value={text} onChange={(e) => setText(e.target.value)} maxLength={200}
          placeholder="e.g. chicken, rice, onion" className="flex-1 rounded border-2 border-slate-300 px-3 py-2" />
        <button type="submit" disabled={status === 'loading'} className="rounded bg-brand px-5 py-2 font-semibold text-white disabled:opacity-60">
          {status === 'loading' ? 'Thinking...' : 'Suggest'}
        </button>
      </form>

      <div aria-live="polite" className="mt-6">
        {status === 'loading' && <p role="status">Finding recipes...</p>}
        {status === 'error' && <p role="alert" className="font-semibold text-red-700">{message}</p>}
        {status === 'done' && result.recipes.length === 0 && <p>No recipes found. Try different ingredients.</p>}

        {status === 'done' && result.source === 'ai' && (
          <ul className="grid gap-5 md:grid-cols-3">
            {result.recipes.map((r) => (
              <li key={r.name} className="rounded-xl border border-slate-200 bg-white p-4">
                <h2 className="font-bold">{r.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{r.why}</p>
                {r.missing.length > 0 && <p className="mt-2 text-sm"><strong>You may need:</strong> {r.missing.join(', ')}</p>}
                <ol className="mt-2 list-decimal pl-5 text-sm">{r.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </li>
            ))}
          </ul>
        )}

        {status === 'done' && result.source === 'fallback' && result.recipes.length > 0 && (
          <>
            <p className="mb-4 rounded bg-accent/30 px-3 py-2 text-sm">AI is unavailable right now, so here are matching recipes from our database.</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {result.recipes.map((m) => <RecipeCard key={m.id} id={m.id} name={m.name} thumb={m.thumb} />)}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
