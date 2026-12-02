'use client'

import Link from 'next/link'

export default function ErrorPage({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <main className="status-page">
      <div className="status-emblem">!</div>
      <small>THE ROUTE HIT SOME TURBULENCE</small>
      <h1>We couldn’t complete this journey.</h1>
      <p>Please try again. If the problem continues, return home and choose another route.</p>
      <div><button className="button button-primary" type="button" onClick={unstable_retry}>Try again</button><Link className="button button-outline" href="/">Back to home</Link></div>
    </main>
  )
}
