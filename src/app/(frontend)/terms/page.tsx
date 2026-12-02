import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Use | MyTripRaja™',
  description: 'Terms governing access to the MyTripRaja website and future travel application.',
}

const sections = [
  {
    title: 'About these terms',
    content: <><p>These terms govern your use of the MyTripRaja™ website and, when available, our travel application and related services. By using the service, you agree to these terms and our Privacy Policy.</p></>,
  },
  {
    title: 'Pre-launch website',
    content: <><p>MyTripRaja is currently in development. Features, launch timing, destinations, partner availability, and product previews may change before release. Joining the launch list does not create a booking or guarantee early access.</p></>,
  },
  {
    title: 'Accounts and eligibility',
    content: <><p>When accounts become available, you must provide accurate information and keep your credentials secure. You are responsible for activity performed through your account and must notify us of suspected unauthorised access.</p></>,
  },
  {
    title: 'Travel services',
    content: <><p>Travel inventory may be supplied by third-party partners. Their fare rules, identity requirements, cancellation terms, schedules, and service conditions will apply to bookings made through the platform.</p></>,
  },
  {
    title: 'Acceptable use',
    content: <><p>You may not misuse the service, interfere with its operation, attempt unauthorised access, scrape protected content, impersonate another person, post unlawful material, or use the platform to harm others.</p></>,
  },
  {
    title: 'Community content',
    content: <><p>You retain ownership of content you create. By publishing content through community features, you grant us the permissions needed to host, display, and distribute it within the service. We may remove content that violates these terms or applicable law.</p></>,
  },
  {
    title: 'Intellectual property',
    content: <><p>The MyTripRaja name, logo, product design, software, and original content are owned by or licensed to us. MyTripRaja™ indicates a trademark application and does not grant permission to use the mark.</p></>,
  },
  {
    title: 'Disclaimers and liability',
    content: <><p>Product previews are provided for general information during development. To the extent allowed by law, we are not responsible for events outside our reasonable control or for independent acts of travel partners.</p></>,
  },
  {
    title: 'Changes and contact',
    content: <><p>We may update these terms as the product develops. Material changes will be presented with a revised date. Questions may be sent to <a href="mailto:hello@mytripraja.com">hello@mytripraja.com</a>.</p></>,
  },
]

export default function TermsPage() {
  return <LegalPage eyebrow="The ground rules" title="Terms of Use" intro="The practical terms for using our website today and the MyTripRaja app when it launches." sections={sections} />
}
