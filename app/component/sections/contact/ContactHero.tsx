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

const lines = ["Let's create something", 'memorable together.']

const ContactHero = () => {
  return (
    <section className="relative isolate flex min-h-[45svh] items-center overflow-hidden bg-[#0a0a0a] text-white md:min-h-[55svh]">
      <video
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
        src="/videos/cta-section.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/50 to-black/70"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="main-container flex flex-col items-center py-20 text-center md:py-24"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 text-xs font-medium tracking-[0.3em] text-white/70 uppercase md:mb-8 md:text-sm"
        >
          Contact
        </motion.p>

        <h1 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                variants={lineReveal}
                className={`block ${i > 0 ? 'text-white/70' : ''}`}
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

export default ContactHero
