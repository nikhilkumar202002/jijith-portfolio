'use client'

import { motion, type Variants } from 'motion/react'
import { ButtonLink } from '../../ui/Button'
import DotField from '../../ui/DotField'
import HeroWordmark from './HeroWordmark'
import { usePreloaderDone } from '../../ui/Preloader'

const meta = ['Multimedia & Motion Designer', '5+ years of experience', 'Design · Motion · Branding']

const ease = [0.22, 1, 0.36, 1] as const

const enter: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (step: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease, delay: 0.15 + step * 0.09 },
  }),
}

const Hero = () => {
  const ready = usePreloaderDone()

  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] flex-col overflow-clip bg-background text-foreground">
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      <div className="relative flex flex-1 flex-col">
        {/* The logo mark in dots, scattering under the cursor. Steps back on tablet, hidden on phones. */}
        <DotField
          source={{ src: '/Logo/jijithrnair-logo-favicon.png' }}
          align="right"
          scale={0.8}
          play={ready}
          className="main-container absolute! inset-0 -z-10 hidden text-foreground md:block md:opacity-35 lg:opacity-100"
        />

        <motion.div
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          className="main-container grid flex-1 grid-rows-[auto_1fr_auto] gap-y-[clamp(1.5rem,1.06rem+1.79vw,3rem)] py-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)] md:grid-rows-[1fr_auto_auto]"
        >
          <motion.ul
            variants={enter}
            custom={0}
            className="flex flex-col gap-1.5 text-sm text-foreground/55 md:-mb-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)] md:flex-row md:flex-wrap md:gap-x-6 md:self-end"
          >
            {meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>

          <motion.h1
            variants={enter}
            custom={1}
            className="self-end text-[clamp(1.875rem,min(1.2rem+1.8vw,4.8svh),3.25rem)] leading-[1.02] font-medium tracking-[-0.05em] text-balance md:w-1/2"
          >
            Turning ideas into visual experiences.{' '}
            <span className="sheen">A multimedia designer crafting motion, video and brand visuals.</span>
          </motion.h1>

          <motion.div variants={enter} custom={2} className="flex flex-wrap gap-3 self-end">
            <ButtonLink href="/portfolio" caption="Motion, video & design">
              Explore my work
            </ButtonLink>
            <ButtonLink href="/contact-me" variant="secondary">
              Hire me
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>

      <HeroWordmark text="JIJITH R NAIR" />
    </section>
  )
}

export default Hero
