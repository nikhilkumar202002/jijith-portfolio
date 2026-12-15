'use client'

import { useState } from 'react'
import { usePortfolio, usePortfolioCategories } from '@/app/lib/hooks'
import ParallaxGrid from './ParallaxGrid'
import PortfolioStatus from './PortfolioStatus'

const tabClass = (active: boolean) =>
  `block rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 md:px-6 ${
    active
      ? 'border-foreground bg-foreground text-background'
      : 'border-foreground/15 hover:border-foreground hover:bg-foreground hover:text-background'
  }`

const PortfolioGallery = () => {
  const { status, data: videos } = usePortfolio()
  const { data: categories } = usePortfolioCategories()
  const [category, setCategory] = useState<string | null>(null)

  const items = videos?.filter((video) => !category || video.category?.slug === category) ?? []
  const showTabs = status === 'success' && (categories?.length ?? 0) > 1

  return (
    <section id="portfolio" className="w-full overflow-hidden pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="main-container">
        {showTabs && (
          <ul aria-label="Filter projects" className="mb-14 flex flex-wrap justify-center gap-2 md:mb-20 md:gap-3">
            <li>
              <button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={tabClass(!category)}>
                All
              </button>
            </li>
            {categories?.map(({ slug, name }) => (
              <li key={slug}>
                <button
                  type="button"
                  aria-pressed={category === slug}
                  onClick={() => setCategory(slug)}
                  className={tabClass(category === slug)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}

        {status === 'success' && items.length > 0 ? (
          <ParallaxGrid key={category ?? 'all'} items={items} />
        ) : (
          <PortfolioStatus status={status} empty={items.length === 0} />
        )}
      </div>
    </section>
  )
}

export default PortfolioGallery
