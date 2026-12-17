'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { usePreloaderDone } from '../../ui/Preloader'

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Scroll progress of one letter's turn, 0 → 1. The turn waits for a short first
 * stretch of scroll, runs over about a screen, and starts a little later per letter.
 */
const letterProgress = (scrollY: number, index: number) => {
  if (typeof window === 'undefined') return 0
  const vh = window.innerHeight
  const y = scrollY - vh * 0.1
  const start = vh * index * 0.04
  const end = vh * (0.55 + index * 0.04)
  return easeInOutCubic(Math.min(1, Math.max(0, (y - start) / (end - start))))
}

const Letter = ({
  char,
  index,
  scrollY,
  reduced,
  ready,
}: {
  char: string
  index: number
  scrollY: MotionValue<number>
  reduced: boolean
  ready: boolean
}) => {
  const outY = useTransform(scrollY, (v) => (reduced ? '0%' : `${letterProgress(v, index) * -150}%`))
  const inY = useTransform(scrollY, (v) => (reduced ? '150%' : `${(1 - letterProgress(v, index)) * 150}%`))
  const glyph = char === ' ' ? ' ' : char

  return (
    <span className="relative inline-block overflow-clip pt-[0.04em] last:pr-[0.05em]">
      {/* Rises into place on load, then slides up and out as the hero scrolls away… */}
      <motion.span
        style={{
          y: outY,
          // Held below the row until the preloader has lifted, then rises in.
          translate: ready || reduced ? undefined : '0 150%',
          animationDelay: `${150 + index * 75}ms`,
        }}
        className={`inline-block will-change-transform ${
          ready && !reduced ? 'animate-[rise_1.6s_cubic-bezier(0.22,1,0.36,1)_both]' : ''
        }`}
      >
        {glyph}
      </motion.span>
      {/* …while its twin rises in from below. */}
      <motion.span style={{ y: inY }} className="absolute inset-x-0 top-[0.04em] inline-block will-change-transform">
        {glyph}
      </motion.span>
    </span>
  )
}

/** The name, set edge to edge between two rules. */
const HeroWordmark = ({ text }: { text: string }) => {
  const rowRef = useRef<HTMLDivElement>(null)
  const [fontSize, setFontSize] = useState<number | null>(null)
  const { scrollY } = useScroll()
  const reduced = useReducedMotion() ?? false
  const ready = usePreloaderDone()

  // Size the word so its letters exactly span the row, re-fitting when the row or the font changes.
  useLayoutEffect(() => {
    const row = rowRef.current
    if (!row) return

    const fit = () => {
      const probe = document.createElement('span')
      probe.textContent = text
      Object.assign(probe.style, {
        position: 'absolute',
        visibility: 'hidden',
        whiteSpace: 'pre',
        fontSize: '100px',
        fontWeight: '500',
        letterSpacing: '-0.05em',
      })
      row.appendChild(probe)
      const need = probe.getBoundingClientRect().width
      probe.remove()
      const avail = row.clientWidth
      if (need && avail) setFontSize((100 * avail) / need * 0.99)
    }

    fit()
    document.fonts.ready.then(fit)
    const observer = new ResizeObserver(fit)
    observer.observe(row)
    return () => observer.disconnect()
  }, [text])

  return (
    <div className="main-container relative z-10 pb-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)]">
      <hr className="border-foreground/12" />
      <div
        ref={rowRef}
        aria-hidden="true"
        style={{ fontSize: fontSize ?? '15vw' }}
        className="flex justify-between overflow-clip py-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)] leading-[0.74] font-medium tracking-[-0.05em] whitespace-nowrap select-none"
      >
        {[...text].map((char, i) => (
          <Letter key={i} char={char} index={i} scrollY={scrollY} reduced={reduced} ready={ready} />
        ))}
      </div>
      <hr className="border-foreground/12" />
    </div>
  )
}

export default HeroWordmark
