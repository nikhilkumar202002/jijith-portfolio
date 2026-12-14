import type { Metadata } from 'next'
import PortfolioHero from '../component/sections/portfolio/PortfolioHero'
import PortfolioGallery from '../component/sections/portfolio/PortfolioGallery'
import Cta from '../component/sections/home/Cta'

export const metadata: Metadata = {
  title: 'Portfolio – Jijith R. Nair',
  description:
    'Reels, motion graphics, video edits and social media creatives by multimedia designer Jijith R. Nair.',
}

const page = () => {
  return (
    <main>
      <PortfolioHero />
      <PortfolioGallery />
      <Cta />
    </main>
  )
}

export default page
