export default function Placeholder({ title, children }) {
  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <p className="mt-3 max-w-prose text-slate-600">{children}</p>
      <p className="mt-6 inline-block rounded bg-accent/30 px-3 py-1 text-sm">Placeholder screen. Built in a later assignment.</p>
    </section>
  )
}
