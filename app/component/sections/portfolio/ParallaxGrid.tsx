'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Expand, Play } from 'lucide-react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { ApiPortfolioVideo } from '@/app/lib/api'
import VideoLightbox from './VideoLightbox'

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

const mediaClass =
  'absolute inset-0 h-full w-full scale-[1.18] object-cover transition-[scale] duration-700 group-hover:scale-[1.24] motion-reduce:transform-none!'

const VideoCard = ({
  project,
  index,
  onOpen,
}: {
  project: ApiPortfolioVideo
  index: number
  onOpen: (index: number) => void
}) => {
  const cardRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const isImage = project.media_type === 'image'
  // Videos with a thumbnail show it at rest and play only on hover; without one they autoplay in view.
  const hoverToPlay = !isImage && Boolean(project.thumbnail_url)
  const [playing, setPlaying] = useState(false)
  const mediaY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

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
    if (!video || !card || hoverToPlay) return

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
  }, [hoverToPlay])

  const startPreview = () => {
    if (!hoverToPlay) return
    videoRef.current?.play().catch(() => {})
  }

  const stopPreview = () => {
    const video = videoRef.current
    if (!hoverToPlay || !video) return
    video.pause()
    video.currentTime = 0
    setPlaying(false)
  }

  return (
    <motion.article
      ref={cardRef}
      style={{ scale, rotate, opacity, clipPath }}
      onPointerEnter={(event) => event.pointerType === 'mouse' && startPreview()}
      onPointerLeave={stopPreview}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 will-change-transform md:rounded-3xl motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:[clip-path:none]!"
    >
      {isImage ? (
        <motion.img
          style={{ y: mediaY }}
          className={mediaClass}
          src={project.image_url ?? project.thumbnail_url ?? undefined}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      ) : (
        <motion.video
          ref={videoRef}
          style={{ y: mediaY }}
          className={mediaClass}
          src={project.video_url ?? undefined}
          poster={hoverToPlay ? undefined : (project.thumbnail_url ?? undefined)}
          onPlaying={() => setPlaying(true)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}

      {hoverToPlay && (
        // Covers the video until it is actually playing, so there's never a blank frame.
        <motion.img
          style={{ y: mediaY }}
          className={`${mediaClass} z-[1] transition-[scale,opacity] ${playing ? 'opacity-0' : 'opacity-100'}`}
          src={project.thumbnail_url ?? undefined}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        onClick={() => {
          stopPreview()
          onOpen(index)
        }}
        onFocus={startPreview}
        onBlur={stopPreview}
        aria-label={`${isImage ? 'View' : 'Play'} ${project.title} full screen`}
        className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center focus-visible:outline-none"
      >
        <span
          className={`flex size-14 scale-90 ${playing ? 'group-hover:opacity-0!' : ''} items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 md:size-16`}
        >
          {isImage ? <Expand size={22} /> : <Play size={22} fill="currentColor" className="translate-x-0.5" />}
        </span>
      </button>
    </motion.article>
  )
}

const Column = ({
  items,
  progress,
  travel,
  onOpen,
}: {
  items: { project: ApiPortfolioVideo; index: number }[]
  progress: MotionValue<number>
  travel: [number, number]
  onOpen: (index: number) => void
}) => {
  const y = useTransform(progress, [0, 1], travel)

  return (
    <motion.div style={{ y }} className="flex flex-col gap-6 md:gap-10 lg:gap-14 motion-reduce:transform-none!">
      {items.map(({ project, index }) => (
        <VideoCard key={project.id} project={project} index={index} onOpen={onOpen} />
      ))}
    </motion.div>
  )
}

const ParallaxGrid = ({ items }: { items: ApiPortfolioVideo[] }) => {
  const gridRef = useRef<HTMLDivElement>(null)
  const columnCount = useColumnCount()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
          onOpen={setOpenIndex}
        />
      ))}

      <VideoLightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
      />
    </div>
  )
}

export default ParallaxGrid
