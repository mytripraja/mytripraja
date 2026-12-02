import Link from 'next/link'
import { Footer, Navbar } from '@/components/MarketingSite'

export default function NotFound() {
  return (
    <>
      <Navbar/>
      <main className="status-page">
        <div className="status-code">404</div>
        <small>THIS ROUTE ISN’T ON THE MAP</small>
        <h1>Let’s find a better way.</h1>
        <p>The page may have moved, or the destination may not be available yet.</p>
        <div><Link className="button button-primary" href="/">Back to home</Link><Link className="button button-outline" href="/destinations">Explore destinations</Link></div>
      </main>
      <Footer/>
    </>
  )
}
