'use client'

import { motion } from 'motion/react'

const paragraphs = [
  'With over 5 years of professional experience in graphic design, motion graphics and video editing, I create visually compelling content that connects brands with their audiences.',
  'My background in 3D Animation, Visual Effects and Marketing lets me combine creative thinking with strategic communication, so every piece is designed to look good and to work.',
  'From static designs to dynamic animations, I focus on delivering work that looks exceptional and communicates effectively, whether it is a brand identity, a campaign or a 15-second reel.',
]

const stats = [
  { value: '5+', label: 'Years of experience' },
  { value: '3', label: 'Creative teams worked with' },
  { value: '2018', label: 'Started designing professionally' },
  { value: '5', label: 'Industry-standard tools mastered' },
]

const ease = [0.22, 1, 0.36, 1] as const

const Story = () => {
  return (
    <section id="story" className="w-full py-24 md:py-32">
      <div className="main-container grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <p className="mb-6 text-xs font-medium tracking-[0.3em] text-foreground/60 uppercase md:text-sm">
            My Story
          </p>
          <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
            Where creativity <br className="hidden sm:block" />
            meets strategy.
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease }}
              className={
                i === 0
                  ? 'text-[clamp(1.25rem,2.2vw,1.875rem)] leading-snug font-medium tracking-tight'
                  : 'text-base leading-relaxed text-foreground/70 md:text-lg'
              }
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>

      <div className="main-container mt-16 md:mt-24">
        <ul className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {stats.map(({ value, label }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
              className={`flex aspect-[4/3] flex-col justify-between rounded-2xl p-5 md:rounded-3xl md:p-7 ${
                i === 0 ? 'bg-foreground text-background' : 'bg-foreground/[0.04]'
              }`}
            >
              <span className="text-[clamp(2.25rem,5vw,4rem)] leading-none font-semibold tracking-tight">
                {value}
              </span>
              <span
                className={`text-sm md:text-base ${
                  i === 0 ? 'text-background/70' : 'text-foreground/60'
                }`}
              >
                {label}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Story
