import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap page not-found">
      <p className="eyebrow">Error 404</p>
      <h1 className="page__title">
        Not in the <em>archive.</em>
      </h1>
      <p className="page__lede">This page was never filed, or it has been moved. Try the index instead.</p>
      <Link href="/" className="btn">
        Back to the front page →
      </Link>
    </section>
  )
}
