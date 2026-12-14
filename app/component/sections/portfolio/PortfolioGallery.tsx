import { projects } from '@/app/data/projects'
import ParallaxGrid from './ParallaxGrid'

const PortfolioGallery = () => {
  return (
    <section id="portfolio" className="w-full overflow-hidden pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="main-container">
        <ParallaxGrid items={projects} />
      </div>
    </section>
  )
}

export default PortfolioGallery
