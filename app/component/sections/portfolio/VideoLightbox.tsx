'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ApiPortfolioVideo } from '@/app/lib/api'

type Props = {
  items: ApiPortfolioVideo[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

const controlClass =
  'flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors duration-300 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white md:size-12'

const mediaClass = 'max-h-full max-w-full rounded-xl bg-black object-contain md:rounded-2xl'

const mediaMotion = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
}

const noopSubscribe = () => () => {}

const VideoLightbox = ({ items, index, onClose, onChange }: Props) => {
  const closeRef = useRef<HTMLButtonElement>(null)
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const open = index !== null
  const project = open ? items[index] : null

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = overflow
      previousFocus?.focus()
    }
  }, [open])

  useEffect(() => {
    if (index === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
      else if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, onChange, onClose])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {project && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`${controlClass} absolute top-4 right-4 z-10 md:top-6 md:right-6`}
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onChange((index - 1 + items.length) % items.length)
                }}
                aria-label="Previous"
                className={`${controlClass} absolute top-1/2 left-3 z-10 -translate-y-1/2 md:left-6`}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onChange((index + 1) % items.length)
                }}
                aria-label="Next"
                className={`${controlClass} absolute top-1/2 right-3 z-10 -translate-y-1/2 md:right-6`}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {project.media_type === 'image' ? (
            <motion.img
              key={project.id}
              {...mediaMotion}
              onClick={(event) => event.stopPropagation()}
              src={project.image_url ?? project.thumbnail_url ?? undefined}
              alt={project.title}
              className={mediaClass}
            />
          ) : (
            <motion.video
              key={project.id}
              {...mediaMotion}
              onClick={(event) => event.stopPropagation()}
              src={project.video_url ?? undefined}
              poster={project.thumbnail_url ?? undefined}
              className={mediaClass}
              controls
              autoPlay
              playsInline
              aria-label={project.title}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default VideoLightbox
