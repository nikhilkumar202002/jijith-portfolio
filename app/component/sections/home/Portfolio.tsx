'use client'

import Link from 'next/link'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

type Project = { title: string; category: string; src: string }

// TODO: replace titles/categories with the real project names.
const projects: Project[] = [
  {
    title: 'Rezora – We Are Live',
    category: 'Motion Graphics',
    src: '/videos/Portfolio/REZORA - Reel - We are Live Now - render.mp4',
  },
  { title: 'Creative Reel 01', category: 'Video Editing', src: '/videos/Portfolio/Video-12592.mp4' },
  { title: 'Creative Reel 02', category: 'Social Media', src: '/videos/Portfolio/Video-42103.mp4' },
  {
    title: 'Rezora – Brand Reel',
    category: 'Motion Graphics',
    src: '/videos/Portfolio/REZORA - Reel opt 3 opt 2 - render.mp4',
  },
  { title: 'Creative Reel 03', category: '2D Animation', src: '/videos/Portfolio/Video-61035.mp4' },
  { title: 'Creative Reel 04', category: 'Social Media', src: '/videos/Portfolio/Video-24139.mp4' },
]

// Column parallax: [start, end] translateY in px over the section's scroll.
// Columns move at different speeds, which creates the depth effect.
const COLUMN_TRAVEL: [number, number][] = [
  [0, -120],
  [160, -220],
  [60, -160],
]

/* ---------- Responsive column count (2 on mobile, 3 from lg) ---------- */
const LG_QUERY = '(min-width: 1024px)'
const subscribe = (cb: () => void) => {
  const media = window.matchMedia(LG_QUERY)
  media.addEventListener('change', cb)
  return () => media.removeEventListener('change', cb)
}
const useColumnCount = () =>
  useSyncExternalStore(
    subscribe,
    () => (window.matchMedia(LG_QUERY).matches ? 3 : 2),
    () => 3
  )

/* ---------- One video card ---------- */
const VideoCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Inner parallax: the video drifts inside its frame while the card scrolls past.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const videoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  // Entry reveal, tied to scroll: the card grows, straightens and un-clips
  // as it travels from the bottom of the viewport to ~60% up.
  const { scrollYProgress: enter } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 0.6'],
  })
  const tilt = index % 2 === 0 ? -6 : 6
  const scale = useTransform(enter, [0, 1], [0.82, 1])
  const rotate = useTransform(enter, [0, 1], [tilt, 0])
  const opacity = useTransform(enter, [0, 0.6], [0.2, 1])
  const clipPath = useTransform(
    enter,
    [0, 1],
    ['inset(18% 12% 0% 12% round 24px)', 'inset(0% 0% 0% 0% round 24px)']
  )

  // Only load/play while the card is near the viewport, to save bandwidth.
  useEffect(() => {
    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Autoplay can be blocked (e.g. low-power mode); ignore. */
          })
        } else {
          video.pause()
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.article
      ref={cardRef}
      style={{ scale, rotate, opacity, clipPath }}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 will-change-transform md:rounded-3xl motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:[clip-path:none]!"
    >
      <motion.video
        ref={videoRef}
        style={{ y: videoY }}
        className="absolute inset-0 h-full w-full scale-[1.18] object-cover transition-[scale] duration-700 group-hover:scale-[1.24] motion-reduce:transform-none!"
        src={encodeURI(project.src)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${project.title} – ${project.category}`}
      />

      {/* Caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pt-16 text-white md:p-6 md:pt-24">
        <span className="text-xs font-medium text-white/60">
          {String(index + 1).padStart(2, '0')} · {project.category}
        </span>
        <h3 className="mt-1 text-base font-semibold tracking-tight md:text-xl">
          {project.title}
        </h3>
      </div>
    </motion.article>
  )
}

/* ---------- One parallax column ---------- */
const Column = ({
  items,
  progress,
  travel,
}: {
  items: { project: Project; index: number }[]
  progress: MotionValue<number>
  travel: [number, number]
}) => {
  const y = useTransform(progress, [0, 1], travel)

  return (
    <motion.div style={{ y }} className="flex flex-col gap-6 md:gap-10 lg:gap-14 motion-reduce:transform-none!">
      {items.map(({ project, index }) => (
        <VideoCard key={project.src} project={project} index={index} />
      ))}
    </motion.div>
  )
}

/* ---------- Heading word, revealed as the heading scrolls in ---------- */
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

/* ---------- Section ---------- */
const Portfolio = () => {
  const gridRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const columnCount = useColumnCount()

  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ['start 0.95', 'start 0.5'],
  })

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })

  // Distribute projects left-to-right across the columns.
  const columns = Array.from({ length: columnCount }, (_, c) =>
    projects
      .map((project, index) => ({ project, index }))
      .filter(({ index }) => index % columnCount === c)
  )

  return (
    <section id="portfolio" className="w-full overflow-hidden py-24 md:py-32">
      {/* Heading: two columns */}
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

      {/* Parallax video grid */}
      <div className="main-container mt-16 md:mt-24">
        <div
          ref={gridRef}
          className="grid grid-cols-2 items-start gap-6 md:gap-10 lg:grid-cols-3 lg:gap-14"
        >
          {columns.map((items, c) => (
            <Column
              key={`${columnCount}-${c}`}
              items={items}
              progress={scrollYProgress}
              travel={COLUMN_TRAVEL[c]}
            />
          ))}
        </div>
      </div>

      {/* View more */}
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
