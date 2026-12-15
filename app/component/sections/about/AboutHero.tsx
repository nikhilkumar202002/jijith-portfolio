'use client'

import { motion, type Variants } from 'motion/react'
import { usePortfolio } from '@/app/lib/hooks'
import type { ApiPortfolioVideo } from '@/app/lib/api'
import CvDownloadButton from '../../ui/CvDownloadButton'

const ease = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}

const lineReveal: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const lines = ['Designer. Animator.', 'Visual Storyteller.']

const ReelsMarquee = ({ videos }: { videos: ApiPortfolioVideo[] }) => (
  <div
    aria-hidden="true"
    className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
  >
    <div
      className="flex w-max animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused] md:gap-5 md:pr-5"
      style={{ ['--marquee-duration' as string]: '45s' }}
    >
      {[...videos, ...videos].map(({ id, title, media_type, video_url, image_url, thumbnail_url }, i) => (
        <div
          key={`${id}-${i}`}
          className="relative aspect-[9/16] w-[150px] shrink-0 overflow-hidden rounded-2xl bg-neutral-900 md:w-[210px] md:rounded-3xl"
        >
          {media_type === 'image' ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="h-full w-full object-cover"
              src={image_url ?? thumbnail_url ?? undefined}
              alt={title}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <video
              className="h-full w-full object-cover"
              src={video_url ?? undefined}
              poster={thumbnail_url ?? undefined}
              title={title}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
        </div>
      ))}
    </div>
  </div>
)

const AboutHero = () => {
  const { data: videos } = usePortfolio()

  return (
    <section className="relative isolate overflow-hidden bg-[#0a0a0a] pb-20 text-white md:pb-28">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="main-container flex flex-col items-center pt-20 pb-14 text-center md:pt-28 md:pb-20"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 text-xs font-medium tracking-[0.3em] text-white/60 uppercase md:mb-8 md:text-sm"
        >
          About Me
        </motion.p>

        <h1 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                variants={lineReveal}
                className={`block ${i > 0 ? 'text-white/60' : ''}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div variants={fadeUp} className="mt-10 min-h-[54px]">
          <CvDownloadButton className="border-white/30 text-white hover:border-white hover:bg-white hover:text-black" />
        </motion.div>
      </motion.div>

      {videos && videos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <ReelsMarquee videos={videos} />
        </motion.div>
      )}
    </section>
  )
}

export default AboutHero
