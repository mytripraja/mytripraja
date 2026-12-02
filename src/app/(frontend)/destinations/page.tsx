import type { Metadata } from 'next'
import DestinationCollectionPage from '@/components/DestinationCollectionPage'

export const metadata: Metadata = {
  title: 'Popular Destinations in India | MyTripRaja™',
  description: 'Explore 40 popular Indian destinations with best seasons, annual highlights, visiting times, and practical trip details.',
}

export default function DestinationsPage() {
  return <DestinationCollectionPage variant="popular" />
}
