import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PlaceDetailPage from '@/components/PlaceDetailPage'
import { getPlace, internationalPlaces } from '@/lib/places'

export const dynamicParams = false

export function generateStaticParams() {
  return internationalPlaces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const place = getPlace('international', slug)
  return place ? { title: `${place.city} International Guide | MyTripRaja™`, description: place.description } : {}
}

export default async function InternationalDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const place = getPlace('international', slug)
  if (!place) notFound()
  return <PlaceDetailPage place={place}/>
}
