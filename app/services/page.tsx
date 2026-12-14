import type { Metadata } from 'next'
import ServicesHero from '../component/sections/services/ServicesHero'
import ServiceList from '../component/sections/services/ServiceList'
import Process from '../component/sections/home/Process'
import Cta from '../component/sections/home/Cta'

export const metadata: Metadata = {
  title: 'Services – Jijith R. Nair',
  description:
    'Graphic design, motion graphics, video editing, social media creatives, brand and marketing design, and presentation design by Jijith R. Nair.',
}

const page = () => {
  return (
    <main>
      <ServicesHero />
      <ServiceList />
      <Process />
      <Cta />
    </main>
  )
}

export default page
