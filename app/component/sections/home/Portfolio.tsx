'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { usePortfolio } from '@/app/lib/hooks'
import ParallaxGrid from '../portfolio/ParallaxGrid'
import PortfolioStatus from '../portfolio/PortfolioStatus'

const HOME_LIMIT = 6

const HeadingWord = ({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) => {
  const start = index / (total + 1)
  const end = start + 2 / (total + 1)
  const y = useTransform(progress, [start, end], ['110%', '0%'])
  const rotate = useTransform(progress, [start, end], [8, 0])

  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        style={{ y, rotate }}
        className="inline-block origin-bottom-left motion-reduce:transform-none!"
      >
        {word}
      </motion.span>
    </span>
  )
}

const headingWords = ['Ideas.', 'Design.', 'Impact.']

const Portfolio = () => {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { status, data: videos } = usePortfolio()
  const featured = videos?.filter((video) => video.is_featured) ?? []
  const items = (featured.length ? featured : (videos ?? [])).slice(0, HOME_LIMIT)

  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ['start 0.95', 'start 0.5'],
  })

  return (
    <section id="portfolio" className="w-full overflow-hidden py-24 md:py-32">
      <div className="main-container grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
        <h2
          ref={headingRef}
          aria-label="Ideas. Design. Impact."
          className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight"
        >
          {headingWords.map((word, i) => (
            <span key={word} aria-hidden="true">
              <HeadingWord
                word={word}
                index={i}
                total={headingWords.length}
                progress={headingProgress}
              />
              {i === 1 ? <br className="hidden sm:block" /> : ' '}
              {i === 1 && <span className="sm:hidden"> </span>}
            </span>
          ))}
        </h2>
        <p className="max-w-xl text-base text-foreground/60 md:justify-self-end md:text-lg">
          A curated collection of creative projects exploring the intersection of
          design, motion and visual communication.
        </p>
      </div>

      <div className="main-container mt-16 md:mt-24">
        {status === 'success' && items.length > 0 ? (
          <ParallaxGrid items={items} />
        ) : (
          <PortfolioStatus status={status} empty={items.length === 0} />
        )}
      </div>

      <div className="main-container flex justify-center">
        <Link
          href="/portfolio"
          className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
        >
          View more creatives
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  )
}

export default Portfolio
