import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PlaceDetailPage from '@/components/PlaceDetailPage'
import { devotionalPlaces, getPlace } from '@/lib/places'

export const dynamicParams = false

export function generateStaticParams() {
  return devotionalPlaces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const place = getPlace('devotional', slug)
  return place ? { title: `${place.city} Devotional Guide | MyTripRaja™`, description: place.description } : {}
}

export default async function DevotionalDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const place = getPlace('devotional', slug)
  if (!place) notFound()
  return <PlaceDetailPage place={place}/>
}
