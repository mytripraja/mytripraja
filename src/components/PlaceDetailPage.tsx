import { Footer, Navbar } from '@/components/MarketingSite'
import { PlaceDetail } from '@/components/PlaceExplorer'
import type { Place } from '@/lib/places'

export default function PlaceDetailPage({ place }: { place: Place }) {
  return <><Navbar/><PlaceDetail place={place}/><Footer/></>
}
