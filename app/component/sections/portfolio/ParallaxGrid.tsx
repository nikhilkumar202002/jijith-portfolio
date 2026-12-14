'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Project } from '@/app/data/projects'

const COLUMN_TRAVEL: [number, number][] = [
  [0, -120],
  [160, -220],
  [60, -160],
]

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

const VideoCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const videoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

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

  useEffect(() => {
    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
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

const ParallaxGrid = ({ items }: { items: Project[] }) => {
  const gridRef = useRef<HTMLDivElement>(null)
  const columnCount = useColumnCount()

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })

  const columns = Array.from({ length: columnCount }, (_, c) =>
    items
      .map((project, index) => ({ project, index }))
      .filter(({ index }) => index % columnCount === c)
  )

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 items-start gap-6 md:gap-10 lg:grid-cols-3 lg:gap-14"
    >
      {columns.map((column, c) => (
        <Column
          key={`${columnCount}-${c}`}
          items={column}
          progress={scrollYProgress}
          travel={COLUMN_TRAVEL[c]}
        />
      ))}
    </div>
  )
}

export default ParallaxGrid
