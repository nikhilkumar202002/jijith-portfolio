'use client'

import { useEffect, useRef } from 'react'

type Props = {
  text: string
  className?: string
}

/** Dot grid in CSS px, and the size of one dot. */
const GAP = 4
const DOT = 2
/** How close the cursor must get to push a dot, and how hard it pushes. */
const REACH = 160
const PUSH = 6000
/** Pull back home (low, so dots drift far) and damping (high, so they glide). */
const SPRING = 0.02
const FRICTION = 0.93
/** Assembly: how long one dot takes to land, and the spread of start times. */
const FORM_MS = 1400
const STAGGER_MS = 600

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * A word drawn as a field of dots. The dots fly in and assemble the first time
 * it scrolls into view, then scatter away from the cursor and drift back.
 */
const DotWordmark = ({ text, className = '' }: Props) => {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!host || !canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')

    // Per dot: home position, start position, cursor offset + velocity, start delay
    let count = 0
    let homeX = new Float32Array(0)
    let homeY = new Float32Array(0)
    let startX = new Float32Array(0)
    let startY = new Float32Array(0)
    let offX = new Float32Array(0)
    let offY = new Float32Array(0)
    let velX = new Float32Array(0)
    let velY = new Float32Array(0)
    let delay = new Float32Array(0)

    let width = 0
    let height = 0
    let color = ''
    let visible = false
    let running = false
    let assembled = reduced
    let formAt = -1
    let frame = 0
    const pointer = { x: -9999, y: -9999 }

    const readColor = () => {
      color = getComputedStyle(host).color
    }

    const build = () => {
      const rect = host.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      if (!width || !height) return

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Draw the word offscreen at full size, fitted to the box, then sample it on the grid.
      const off = document.createElement('canvas')
      off.width = Math.round(width)
      off.height = Math.round(height)
      const octx = off.getContext('2d', { willReadFrequently: true })
      if (!octx) return

      const { fontFamily } = getComputedStyle(host)
      const fontFor = (size: number) => `700 ${size}px ${fontFamily}`
      octx.font = fontFor(100)
      const metrics = octx.measureText(text)
      const textHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
      const size = Math.min((width * 0.98 * 100) / metrics.width, (height * 0.92 * 100) / textHeight)

      octx.font = fontFor(size)
      octx.fillStyle = '#fff'
      octx.textAlign = 'center'
      octx.textBaseline = 'alphabetic'
      const fitted = octx.measureText(text)
      const ascent = fitted.actualBoundingBoxAscent
      const descent = fitted.actualBoundingBoxDescent
      octx.fillText(text, off.width / 2, (off.height + ascent - descent) / 2)

      const data = octx.getImageData(0, 0, off.width, off.height).data
      const xs: number[] = []
      const ys: number[] = []
      for (let y = 0; y < off.height; y += GAP) {
        for (let x = 0; x < off.width; x += GAP) {
          if (data[(y * off.width + x) * 4 + 3] > 128) {
            xs.push(x)
            ys.push(y)
          }
        }
      }

      count = xs.length
      homeX = Float32Array.from(xs)
      homeY = Float32Array.from(ys)
      startX = new Float32Array(count)
      startY = new Float32Array(count)
      offX = new Float32Array(count)
      offY = new Float32Array(count)
      velX = new Float32Array(count)
      velY = new Float32Array(count)
      delay = new Float32Array(count)

      // Each dot sets off from a point blown out along its own random direction.
      const spread = Math.max(width, height) * 0.5
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const dist = (0.35 + Math.random() * 0.65) * spread
        startX[i] = homeX[i] + Math.cos(angle) * dist
        startY[i] = homeY[i] + Math.sin(angle) * dist
        delay[i] = Math.random() * STAGGER_MS
      }
    }

    /** Paints one frame; returns whether anything is still moving. */
    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height)
      if (!assembled && formAt < 0) return false

      const elapsed = formAt >= 0 ? now - formAt : Infinity
      let busy = false
      ctx.fillStyle = color
      ctx.beginPath()

      for (let i = 0; i < count; i++) {
        let x = homeX[i]
        let y = homeY[i]

        const t = Math.min(1, Math.max(0, (elapsed - delay[i]) / FORM_MS))
        if (t < 1) {
          busy = true
          const e = easeInOutCubic(t)
          x = startX[i] + (x - startX[i]) * e
          y = startY[i] + (y - startY[i]) * e
        }

        if (!reduced) {
          const dx = x + offX[i] - pointer.x
          const dy = y + offY[i] - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < REACH * REACH) {
            // Inverse-square shove; the floor stops a direct hit launching a dot off the canvas.
            const force = PUSH / Math.max(d2, 400)
            const d = Math.sqrt(d2) || 1
            velX[i] += (dx / d) * force
            velY[i] += (dy / d) * force
          }
          velX[i] = (velX[i] - offX[i] * SPRING) * FRICTION
          velY[i] = (velY[i] - offY[i] * SPRING) * FRICTION
          offX[i] += velX[i]
          offY[i] += velY[i]
          if (Math.abs(velX[i]) > 0.02 || Math.abs(velY[i]) > 0.02) busy = true
        }

        ctx.rect(x + offX[i], y + offY[i], DOT, DOT)
      }

      ctx.fill()
      if (formAt >= 0 && elapsed > FORM_MS + STAGGER_MS) {
        formAt = -1
        assembled = true
      }
      return busy
    }

    // The loop only runs while the word is on screen and something is moving.
    const step = (now: number) => {
      if (!running) return
      const busy = draw(now)
      if (!visible || !busy) {
        running = false
        return
      }
      frame = requestAnimationFrame(step)
    }

    const wake = () => {
      if (running || reduced || !visible || !count) return
      running = true
      frame = requestAnimationFrame(step)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      wake()
    }

    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const onSchemeChange = () => {
      readColor()
      draw(performance.now())
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        build()
        draw(performance.now())
        wake()
      }, 200)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !assembled && formAt < 0 && count) formAt = performance.now()
        if (visible) wake()
      },
      { threshold: 0.35 }
    )

    let cancelled = false
    // The word must be sampled in the site's web font, so wait for fonts first.
    document.fonts.ready.then(() => {
      if (cancelled) return
      readColor()
      build()
      draw(performance.now())
      observer.observe(host)
    })

    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerleave', onPointerLeave)
    scheme.addEventListener('change', onSchemeChange)
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      running = false
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      observer.disconnect()
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      scheme.removeEventListener('change', onSchemeChange)
      window.removeEventListener('resize', onResize)
    }
  }, [text])

  return (
    <div ref={hostRef} aria-hidden="true" className={`relative select-none ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}

export default DotWordmark
