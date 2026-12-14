import type { Metadata } from 'next'
import ContactHero from '../component/sections/contact/ContactHero'
import ContactSection from '../component/sections/contact/ContactSection'

export const metadata: Metadata = {
  title: 'Contact – Jijith R. Nair',
  description:
    'Get in touch with Jijith R. Nair for graphic design, motion graphics, video editing and social media creatives.',
}

const page = () => {
  return (
    <main>
      <ContactHero />
      <ContactSection />
    </main>
  )
}

export default page
