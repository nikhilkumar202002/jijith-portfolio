'use client'

import { useState } from 'react'
import { usePortfolio, usePortfolioCategories } from '@/app/lib/hooks'
import ParallaxGrid from './ParallaxGrid'
import PortfolioStatus from './PortfolioStatus'

const tabClass = (active: boolean) =>
  `inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 md:px-6 ${
    active
      ? 'border-foreground bg-foreground text-background'
      : 'border-foreground/15 hover:border-foreground hover:bg-foreground hover:text-background'
  }`

const TabCount = ({ count }: { count: number }) => (
  <span className="text-xs tabular-nums opacity-50">{count}</span>
)

const PortfolioGallery = () => {
  const { status, data: videos } = usePortfolio()
  const { data: categories } = usePortfolioCategories()
  const [category, setCategory] = useState<string | null>(null)

  const items = videos?.filter((video) => !category || video.category?.slug === category) ?? []
  const counts = new Map<string, number>()
  videos?.forEach((video) => {
    const slug = video.category?.slug
    if (slug) counts.set(slug, (counts.get(slug) ?? 0) + 1)
  })
  const showTabs = status === 'success' && (categories?.length ?? 0) > 1

  return (
    <section id="portfolio" className="w-full overflow-hidden pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="main-container">
        {showTabs && (
          <ul aria-label="Filter projects" className="-mx-5 mb-14 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] md:mx-0 md:mb-20 md:flex-wrap md:justify-center md:gap-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden [&>li]:shrink-0 [&>li]:snap-start">
            <li>
              <button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={tabClass(!category)}>
                All
                <TabCount count={videos?.length ?? 0} />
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
                  <TabCount count={counts.get(slug) ?? 0} />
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
