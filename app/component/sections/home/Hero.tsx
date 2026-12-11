'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, type Variants } from 'motion/react'
import type { CSSProperties } from 'react'

type MarqueeRow = {
  words: string[]
  duration: number
  reverse?: boolean
  outline?: boolean
}

const marquee: MarqueeRow = {
  words: ['Design', 'Motion', 'Branding', 'Visual', 'Animation', 'Experience'],
  duration: 60,
}

const stats = [
  { value: '5+', label: 'Years of Experience' },
  { value: 'Design + Motion', label: 'Creative Expertise' },
]

const ease =[0.22, 1, 0.36, 1] as const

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

const MarqueeLine = ({ words, duration, reverse, outline }: MarqueeRow) => {
  // Render the sequence twice so translating by -50% loops seamlessly.
  const sequence = [...words, ...words]

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <div
        className="flex w-max animate-marquee will-change-transform"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as CSSProperties
        }
      >
        {sequence.map((word, i) => (
          <span
            key={i}
            className={`flex items-center gap-[0.35em] pr-[0.35em] text-[38vw] leading-none font-bold uppercase tracking-tight md:text-[24vw] ${
              outline ? 'text-outline' : ''
            }`}
          >
            {word}
            <span className="text-[0.35em]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#0a0a0a] text-white">
      {/* Infinite scrolling background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex select-none flex-col justify-center text-white/10"
      >
        <MarqueeLine {...marquee} />
      </div>

      {/* Vignette to keep the foreground readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.85)_0%,rgba(10,10,10,0.4)_55%,transparent_100%)]"
      />

      {/* Foreground content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="main-container flex flex-col items-center py-24 text-center"
      >
        <h1 className="text-[clamp(2.5rem,7vw,6.5rem)] leading-[1.05] font-semibold tracking-tight">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={lineReveal} className="block">
              Turning Ideas Into
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={lineReveal} className="block text-white/90">
              Visual Experiences.
            </motion.span>
          </span>
        </h1>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Link
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition-transform duration-300 hover:scale-[1.03]"
          >
            Explore my work
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            Hire me
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease }}
        className="absolute inset-x-0 bottom-6 md:bottom-10"
      >
        <ul className="main-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center gap-2 text-xs md:gap-3 md:text-sm"
            >
              <span className="font-semibold text-white">{stat.value}</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/30" />
              <span className="text-white/60">{stat.label}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

export default Hero
