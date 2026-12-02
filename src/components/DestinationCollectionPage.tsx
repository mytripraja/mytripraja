import { Footer, Navbar } from '@/components/MarketingSite'
import { PlaceCollection } from '@/components/PlaceExplorer'
import { getPlaces, type PlaceKind } from '@/lib/places'

export default function DestinationCollectionPage({ variant }: { variant: PlaceKind }) {
  return (
    <>
      <Navbar />
      <PlaceCollection kind={variant} places={getPlaces(variant)} />
      <Footer />
    </>
  )
}
