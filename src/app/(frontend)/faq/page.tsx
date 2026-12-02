import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer, Navbar } from '@/components/MarketingSite'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | MyTripRaja™',
  description: 'Answers about the MyTripRaja launch, bookings, AI planning, safety, community, and notifications.',
}

const faqs = [
  ['What is MyTripRaja™?', 'MyTripRaja is an all-in-one travel super-app being built for Indian travellers. It will bring transport, stays, AI trip planning, live journey tools, and a travel community together in one place.'],
  ['When will MyTripRaja launch?', 'The planned launch is 4 February 2028 at 4:15 PM Indian Standard Time. The live countdown on our home page tracks that moment.'],
  ['Is the app available to download now?', 'Not yet. MyTripRaja is in active development. We are not offering app downloads, paid plans, or bookings before the official release.'],
  ['How does the Notify Me list work?', 'Share your email in the launch form and we will save your place securely. We will use it for essential launch communication and will not sell your contact information.'],
  ['Will MyTripRaja charge a subscription fee?', 'Pricing has not been announced. We will explain any charges clearly before asking you to purchase or subscribe to anything.'],
  ['Which travel services will be supported?', 'We are designing support for flights, trains, intercity buses, hotels, cabs, and holidays. Final availability will depend on verified travel partners at launch.'],
  ['What does the AI Trip Planner do?', 'The planner is being designed to turn your interests, budget, pace, and dates into a personalised itinerary that you can refine before booking.'],
  ['How will live trip tracking work?', 'Live tracking will be optional. You will choose when to share your location, who can view it, and when sharing stops.'],
  ['Can I use MyTripRaja outside India?', 'The first release is focused on travel within and from India. International coverage and availability will be confirmed closer to launch.'],
  ['What can travellers share in the community?', 'The planned community will support travel stories, photos, short videos, practical tips, and destination discussions, subject to community safety rules.'],
  ['How will cancellations work?', 'Cancellation and modification rules will depend on the airline, hotel, railway, bus operator, or other partner selected. Applicable terms will be shown before a future booking is confirmed.'],
  ['How can I contact the team?', 'Email hello@mytripraja.com. Our team is based in Tamil Nadu, India, and we welcome launch questions and partnership enquiries.'],
]

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="faq-main">
        <header className="faq-hero">
          <div className="container">
            <div className="eyebrow light">Help before take-off</div>
            <h1>Questions, meet <em>answers.</em></h1>
            <p>Everything we can share while MyTripRaja™ is still being built.</p>
          </div>
        </header>
        <section className="container faq-section">
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary><span>{String(index + 1).padStart(2, '0')}</span>{question}<i>+</i></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <aside className="faq-contact">
            <span>Still curious?</span>
            <h2>Talk to the Raja team.</h2>
            <p>Send us your question and we’ll point you in the right direction.</p>
            <a className="button button-primary" href="mailto:hello@mytripraja.com?subject=MyTripRaja%20question">Ask a question →</a>
            <Link href="/privacy">Read our Privacy Policy</Link>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  )
}
