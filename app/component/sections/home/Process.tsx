'use client'

import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import {
  Lightbulb,
  PenTool,
  Rocket,
  Search,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react'

type Step = { title: string; description: string; icon: LucideIcon }

const steps: Step[] = [
  {
    title: 'Discover',
    description:
      'Understand the brand, audience, project requirements and creative objectives.',
    icon: Search,
  },
  {
    title: 'Conceptualize',
    description: 'Explore ideas, visual directions and storytelling approaches.',
    icon: Lightbulb,
  },
  {
    title: 'Create',
    description:
      'Transform concepts into compelling designs, animations and visual content.',
    icon: PenTool,
  },
  {
    title: 'Refine',
    description:
      'Fine-tune the creative output through feedback and attention to detail.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Deliver',
    description:
      'Deliver polished, high-quality visuals aligned with the project objectives.',
    icon: Rocket,
  },
]

/* ---------- Arc geometry (desktop) ----------
 * The steps sit on part of a large circle whose centre is off to the left.
 * Each step's horizontal offset is how far the arc bulges at its height.
 */
const ARC_HEIGHT = 720 // px, height of the arc area
const ARC_RADIUS = 700 // px, radius of the circle the arc belongs to
const STEP_GAP = ARC_HEIGHT / (steps.length + 1)
const LABEL_WIDTH = 80 // px, "Step 01" column
const NODE_SIZE = 48 // px, icon circle
const NODE_CENTER = LABEL_WIDTH + 16 + NODE_SIZE / 2 // label + gap + half node

const half = ARC_HEIGHT / 2
const edge = Math.sqrt(ARC_RADIUS ** 2 - half ** 2)
const arcOffset = (y: number) => Math.sqrt(ARC_RADIUS ** 2 - (y - half) ** 2) - edge

const arcPath = `M ${NODE_CENTER} 0 A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${NODE_CENTER} ${ARC_HEIGHT}`

const ease = [0.22, 1, 0.36, 1] as const

/* ---------- Decorative orbit around the centre circle ---------- */
const Orbit = () => (
  <div className="relative mx-auto aspect-square w-[280px] md:w-[360px] lg:w-[320px] xl:w-[400px]">
    {/* Outer ring: light partial arc, rotates slowly */}
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full text-foreground motion-safe:animate-[spin_60s_linear_infinite]"
    >
      <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="600 594" />
    </svg>

    {/* Middle ring: dark arc, rotates the other way */}
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full text-foreground motion-safe:animate-[spin_40s_linear_infinite_reverse]"
    >
      <circle cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="420 585" />
    </svg>

    {/* Inner ring: static */}
    <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full text-foreground">
      <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeOpacity="0.12" />
    </svg>

    {/* Centre circle */}
    <div className="absolute inset-[16%] flex items-center justify-center rounded-full border-2 border-foreground text-foreground">
      <span className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
        Process
      </span>
    </div>
  </div>
)

const Process = () => {
  return (
    <section id="process" className="w-full overflow-hidden py-24 md:py-32">
      {/* Heading: two columns */}
      <div className="main-container grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
        <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          From concept <br className="hidden sm:block" />
          to creation.
        </h2>
        <p className="max-w-xl text-base text-foreground/60 md:justify-self-end md:text-lg">
          Every great design starts with understanding the purpose behind it. My
          creative process focuses on clarity, collaboration and attention to detail.
        </p>
      </div>

      <div className="main-container mt-16 grid items-center justify-center gap-16 md:mt-20 lg:grid-cols-[320px_minmax(0,720px)] lg:gap-12 xl:grid-cols-[400px_minmax(0,720px)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease }}
        >
          <Orbit />
        </motion.div>

        {/* Steps */}
        <div className="relative lg:h-[var(--arc-height)]" style={{ '--arc-height': `${ARC_HEIGHT}px` } as CSSProperties}>
          {/* Desktop arc */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 hidden h-full w-full overflow-visible text-foreground/30 lg:block"
          >
            <motion.path
              d={arcPath}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.25}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.6, ease }}
            />
            <circle cx={NODE_CENTER} cy={0} r={3} fill="currentColor" />
            <circle cx={NODE_CENTER} cy={ARC_HEIGHT} r={3} fill="currentColor" />
          </svg>

          {/* Mobile / tablet straight line */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 border-l border-foreground/20 lg:hidden"
          />

          <ol className="relative flex flex-col gap-10 lg:block">
            {steps.map(({ title, description, icon: Icon }, i) => {
              const y = STEP_GAP * (i + 1)
              const number = String(i + 1).padStart(2, '0')

              return (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease }}
                  style={
                    {
                      '--step-top': `${y - NODE_SIZE / 2}px`,
                      '--step-left': `${arcOffset(y)}px`,
                    } as CSSProperties
                  }
                  className="flex items-start gap-4 lg:absolute lg:top-[var(--step-top)] lg:left-[var(--step-left)] lg:right-0"
                >
                  <span
                    className="hidden h-12 shrink-0 items-center justify-end text-lg font-semibold whitespace-nowrap lg:flex"
                    style={{ width: LABEL_WIDTH }}
                  >
                    Step {number}
                  </span>

                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background ring-8 ring-background">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>

                  <div className="max-w-md pt-1">
                    <span className="mb-1 block text-xs font-medium tracking-[0.2em] text-foreground/50 uppercase lg:hidden">
                      Step {number}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-2 text-foreground/60">{description}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Process
