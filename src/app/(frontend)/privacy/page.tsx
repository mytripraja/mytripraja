import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | MyTripRaja™',
  description: 'How MyTripRaja collects, uses, and protects your personal information.',
}

const sections = [
  {
    title: 'Information we collect',
    content: <><p>Before launch, we collect only the information you choose to share when joining our notification list, such as your name and email address. Once the app launches, we may collect account, booking, trip-planning, device, and support information needed to provide requested services.</p></>,
  },
  {
    title: 'How we use information',
    content: <><p>We use information to send launch updates, operate and improve MyTripRaja™, respond to support requests, keep the service secure, and meet legal obligations. We do not sell personal information.</p></>,
  },
  {
    title: 'Travel partners and service providers',
    content: <><p>When you ask us to arrange a travel service, relevant information may be shared with airlines, rail, bus, hotel, cab, payment, analytics, hosting, and support providers. Each partner processes information under its own terms and applicable law.</p></>,
  },
  {
    title: 'Website analytics and measurement',
    content: <><p>We may use Google Analytics, Microsoft Clarity, and Meta technologies such as the Meta Pixel or related website tags to understand visits, navigation, device information, interactions, and campaign performance. These services may use cookies or similar technologies and process identifiers under their own privacy terms. Where required, we will request consent before enabling non-essential analytics, and available browser or consent controls can be used to limit this measurement.</p></>,
  },
  {
    title: 'Location and safety features',
    content: <><p>Live-location features will be optional and permission-based. Location sharing will only operate when you choose to enable it, and you will be able to stop sharing through the app’s controls.</p></>,
  },
  {
    title: 'Retention and security',
    content: <><p>We retain information only for as long as it is needed for the stated purpose, legal compliance, dispute resolution, and security. We use reasonable technical and organisational safeguards, but no online system can guarantee absolute security.</p></>,
  },
  {
    title: 'Your choices and rights',
    content: <><p>You may ask to access, correct, or delete information associated with you, or withdraw from launch notifications. Some records may be retained where required by law or legitimate operational needs.</p></>,
  },
  {
    title: 'Children’s privacy',
    content: <><p>MyTripRaja is not intended for children to use independently. A parent or guardian should manage travel information for minors and supervise their use of the service.</p></>,
  },
  {
    title: 'Contact us',
    content: <><p>For privacy questions or requests, email <a href="mailto:hello@mytripraja.com">hello@mytripraja.com</a>. We are based in Tamil Nadu, India.</p></>,
  },
]

export default function PrivacyPage() {
  return <LegalPage eyebrow="Your data, respected" title="Privacy Policy" intro="A clear explanation of what we collect, why we need it, and the choices you have." sections={sections} />
}
