import type { Metadata } from 'next'
import DestinationCollectionPage from '@/components/DestinationCollectionPage'

export const metadata: Metadata = {
  title: 'Devotional Journeys in India | MyTripRaja™',
  description: 'Explore 36 devotional journeys across India with temple timings, annual festivals, best seasons, and practical pilgrimage details.',
}

export default function DevotionalPage() {
  return <DestinationCollectionPage variant="devotional" />
}
