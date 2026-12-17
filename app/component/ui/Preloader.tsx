'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/* ── Shared "intro is over" flag ──────────────────────────────────────
   Page intros (the hero, the wordmark) wait on this so they play as the
   curtain lifts instead of behind it. Once set it stays set, so client-side
   navigation never waits again. */
let introDone = false
const listeners = new Set<() => void>()

const finishIntro = () => {
  if (introDone) return
  introDone = true
  document.documentElement.removeAttribute('data-preloading')
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** True once the preloader has fully lifted off the page. */
export const usePreloaderDone = () =>
  useSyncExternalStore(
    subscribe,
    () => introDone,
    () => false
  )

const words = ['Design', 'Motion', 'Video', 'Branding']

/** Shortest time the curtain stays up, so a cached load doesn't just flash. */
const MIN_DURATION = 1800
/** Never hold the page longer than this, even if some asset stalls. */
const MAX_DURATION = 6000
const curtain = [0.76, 0, 0.24, 1] as const
const ease = [0.22, 1, 0.36, 1] as const

const Preloader = () => {
  const reduced = useReducedMotion() ?? false
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [wordIndex, setWordIndex] = useState(0)
  const counterRef = useRef(0)

  // Count up towards the page's real load state: it eases toward 90 while
  // assets arrive, and only runs on to 100 once the window and fonts are ready.
  useEffect(() => {
    let loaded = false
    let frame = 0
    const start = performance.now()

    const markLoaded = () => {
      document.fonts.ready.then(() => {
        loaded = true
      })
    }
    if (document.readyState === 'complete') markLoaded()
    else window.addEventListener('load', markLoaded, { once: true })
    const fallback = setTimeout(() => {
      loaded = true
    }, MAX_DURATION)

    const tick = (now: number) => {
      const elapsed = now - start
      const timeShare = Math.min(1, elapsed / MIN_DURATION)
      const target = loaded ? 100 * timeShare : Math.min(90, 90 * timeShare)
      const next = counterRef.current + (target - counterRef.current) * 0.08
      counterRef.current = target - next < 0.5 ? target : next
      setProgress(Math.round(counterRef.current))

      if (counterRef.current >= 100) {
        // The page intro starts from onExitComplete, once the curtain has fully lifted.
        setTimeout(() => setVisible(false), 250)
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(fallback)
      window.removeEventListener('load', markLoaded)
    }
  }, [])

  // Cycle the disciplines while loading.
  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 450)
    return () => clearInterval(id)
  }, [visible])

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading, ${progress}%`}
          data-preloader
          className="fixed inset-0 z-[100] flex flex-col bg-foreground text-background"
          initial={false}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 1, ease: curtain, delay: 0.35 } }
          }
          style={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <div aria-hidden="true" className="grain absolute inset-0" />

          <motion.div
            className="main-container relative flex flex-1 flex-col justify-between py-[clamp(1.25rem,0.9rem+1.4vw,2.5rem)]"
            exit={reduced ? undefined : { opacity: 0, y: -24, transition: { duration: 0.5, ease } }}
          >
            {/* Top row: name and a role line, set like the hero's meta copy */}
            <div className="flex items-start justify-between gap-6 text-sm text-background/55">
              <span className="font-medium text-background">Jijith R. Nair</span>
              <span className="hidden md:block">Multimedia & Motion Designer</span>
              <span suppressHydrationWarning>Portfolio ©{new Date().getFullYear()}</span>
            </div>

            {/* Centre: the discipline being "loaded" */}
            <div className="flex items-center gap-3 self-start text-[clamp(1.5rem,1.1rem+1.6vw,2.75rem)] leading-none font-medium tracking-[-0.05em]">
              <span className="text-background/40">Crafting</span>
              <span className="relative inline-grid overflow-clip pb-[0.12em]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={words[wordIndex]}
                    initial={reduced ? { opacity: 0 } : { y: '110%' }}
                    animate={reduced ? { opacity: 1 } : { y: '0%' }}
                    exit={reduced ? { opacity: 0 } : { y: '-110%' }}
                    transition={{ duration: 0.45, ease }}
                    className="col-start-1 row-start-1"
                  >
                    {words[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* Bottom: progress rule and the counter */}
            <div className="flex flex-col gap-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)]">
              <div className="flex items-end justify-between gap-6">
                <span className="text-sm text-background/55">Loading experience</span>
                <span className="font-mono text-[clamp(4.5rem,2.5rem+9vw,11rem)] leading-[0.8] font-medium tracking-[-0.06em] tabular-nums">
                  {progress}
                  <span className="text-background/40">%</span>
                </span>
              </div>
              <div className="relative h-px w-full bg-background/15">
                <div
                  className="absolute inset-y-0 left-0 w-full origin-left bg-background"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Preloader
