'use client'

import { motion, type Variants } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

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

const lines = ['Creative solutions', 'that make an impact.']

const ServicesHero = () => {
  return (
    <section className="bg-[#0a0a0a] text-white">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="main-container flex flex-col items-center py-20 text-center md:py-28"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 text-xs font-medium tracking-[0.3em] text-white/60 uppercase md:mb-8 md:text-sm"
        >
          Services
        </motion.p>

        <h1 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                variants={lineReveal}
                className={`block ${i > 0 ? 'text-white/60' : ''}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
      </motion.div>
    </section>
  )
}

export default ServicesHero
