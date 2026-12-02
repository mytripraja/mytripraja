import type { Metadata } from 'next'
import DestinationCollectionPage from '@/components/DestinationCollectionPage'

export const metadata: Metadata = {
  title: 'International Destinations | MyTripRaja™',
  description: 'Explore 48 international destinations across Asia, Europe, the Americas, Africa, Oceania, and the Indian Ocean.',
}

export default function InternationalPage() {
  return <DestinationCollectionPage variant="international" />
}
