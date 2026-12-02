import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PlaceDetailPage from '@/components/PlaceDetailPage'
import { getPlace, popularPlaces } from '@/lib/places'

export const dynamicParams = false

export function generateStaticParams() {
  return popularPlaces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const place = getPlace('popular', slug)
  return place ? { title: `${place.city} Travel Guide | MyTripRaja™`, description: place.description } : {}
}

export default async function DestinationDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const place = getPlace('popular', slug)
  if (!place) notFound()
  return <PlaceDetailPage place={place}/>
}
