import type { Metadata } from 'next'
import AboutHero from '../component/sections/about/AboutHero'
import Story from '../component/sections/about/Story'
import Approach from '../component/sections/about/Approach'
import Experience from '../component/sections/home/Experience'
import Tools from '../component/sections/home/Tools'
import Cta from '../component/sections/home/Cta'

export const metadata: Metadata = {
  title: 'About – Jijith R. Nair',
  description:
    'Jijith R. Nair is a multimedia designer with 5+ years of experience in graphic design, motion graphics and video editing.',
}

const page = () => {
  return (
    <main>
      <AboutHero />
      <Story />
      <Approach />
      <Experience />
      <Tools />
      <Cta />
    </main>
  )
}

export default page
