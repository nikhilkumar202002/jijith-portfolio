'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Clapperboard, PenTool, Sparkles, type LucideIcon } from 'lucide-react'

type Job = {
  role: string
  company: string
  period: string
  /** Short range shown in the vertical pill. */
  range: string
  description: string
  icon: LucideIcon
}

const jobs: Job[] = [
  {
    role: 'Motion Graphic Designer',
    company: 'Whitemonkey – Social Butter',
    period: 'July 2022 – Present',
    range: '2022 – Present',
    description:
      'Creating engaging social media content, short 2D animations, reels and campaign-based motion graphics while collaborating with marketing and content teams.',
    icon: Sparkles,
  },
  {
    role: 'Motion Graphic Designer',
    company: 'Trailblazers PR · Remote',
    period: 'September 2021 – April 2022',
    range: '2021 – 2022',
    description:
      'Developed creative videos, digital campaigns, static creatives and motion graphics aligned with client objectives and brand positioning.',
    icon: Clapperboard,
  },
  {
    role: 'Graphic Designer',
    company: 'Gugnani Marketing – Brand Klick',
    period: 'January 2018 – August 2021',
    range: '2018 – 2021',
    description:
      'Designed brand identities, marketing collateral, product packaging, brochures and catalogues for print and digital platforms.',
    icon: PenTool,
  },
]

// Staggered desktop positions (left offset), alternating sides like a zig-zag.
const offsets = ['lg:ml-0', 'lg:ml-[52%]', 'lg:ml-[10%]']

const ease = [0.22, 1, 0.36, 1] as const
const CORNER = 14

type Connector = { line: string; arrow: string }

/** Builds a dashed elbow path from card `a` to the top-centre of card `b`. */
const buildConnector = (a: HTMLElement, b: HTMLElement): Connector => {
  const aLeft = a.offsetLeft
  const aRight = aLeft + a.offsetWidth
  const y0 = a.offsetTop + a.offsetHeight * 0.45

  const x1 = b.offsetLeft + b.offsetWidth / 2
  const y1 = b.offsetTop - 6

  const goingRight = x1 > aRight
  const x0 = goingRight ? aRight + 8 : aLeft - 8
  const dir = goingRight ? 1 : -1

  const line = [
    `M ${x0} ${y0}`,
    `H ${x1 - CORNER * dir}`,
    `Q ${x1} ${y0} ${x1} ${y0 + CORNER}`,
    `V ${y1}`,
  ].join(' ')
  const arrow = `M ${x1 - 5} ${y1 - 6} L ${x1} ${y1} L ${x1 + 5} ${y1 - 6}`

  return { line, arrow }
}

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [connectors, setConnectors] = useState<Connector[]>([])

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    // offsetLeft/Top ignore CSS transforms, so entrance animations don't skew the lines.
    const measure = () => {
      const cards = cardRefs.current.filter((c): c is HTMLElement => c !== null)
      setConnectors(cards.slice(0, -1).map((card, i) => buildConnector(card, cards[i + 1])))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(timeline)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="w-full py-24 md:py-32">
      <div className="main-container">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-[clamp(2rem,4.5vw,4rem)] leading-[1.1] font-semibold tracking-tight">
            Experience that shapes creativity.
          </h2>

          <div className="flex items-end" aria-label="Career span: 2018 to present">
            <span className="flex h-12 w-24 items-end bg-foreground/[0.06] p-3 text-sm">
              2018
            </span>
            <span className="flex h-20 w-24 items-end bg-foreground p-3 text-sm text-background">
              Present
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mt-16 md:mt-20">
          {/* Desktop connectors */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible text-foreground/40 lg:block"
          >
            {connectors.map(({ line, arrow }, i) => (
              <g key={i} fill="none" stroke="currentColor" strokeWidth={1.25}>
                <path d={line} strokeDasharray="4 6" className="animate-dash-flow" />
                <path d={arrow} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </svg>

          <ol className="relative flex flex-col gap-10 lg:gap-0">
            {jobs.map(({ role, company, period, range, description, icon: Icon }, i) => {
              const highlighted = i % 2 === 0

              return (
                <motion.li
                  key={company}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease }}
                  className={`relative flex gap-5 rounded-[28px] p-4 md:gap-6 lg:w-[42%] ${
                    offsets[i]
                  } ${i > 0 ? 'lg:-mt-6' : ''} ${
                    highlighted ? 'bg-foreground/[0.06]' : 'bg-foreground/[0.03]'
                  }`}
                >
                  {/* Vertical date pill */}
                  <div
                    className={`flex w-12 shrink-0 items-center justify-center rounded-full py-5 ${
                      highlighted
                        ? 'bg-foreground text-background'
                        : 'bg-foreground/80 text-background'
                    }`}
                  >
                    <span className="rotate-180 text-xs font-medium whitespace-nowrap [writing-mode:vertical-rl]">
                      {range}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col py-2 pr-2">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background">
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <h3 className="text-xl leading-tight font-medium tracking-tight md:text-2xl">
                        {role}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm font-medium">{company}</p>
                    <p className="text-sm text-foreground/50">{period}</p>

                    <p className="mt-6 text-sm leading-relaxed text-foreground/70 md:text-base">
                      {description}
                    </p>
                  </div>

                  {/* Mobile connector */}
                  {i < jobs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-full left-10 h-10 border-l border-dashed border-foreground/30 lg:hidden"
                    />
                  )}
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Experience
