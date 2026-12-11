'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

const tools = [
  { name: 'Photoshop', src: '/Icons/photoshop.png' },
  { name: 'Illustrator', src: '/Icons/illustrator.png' },
  { name: 'After Effects', src: '/Icons/after-effects.png' },
  { name: 'Premiere Pro', src: '/Icons/adobe-premiere-pro.png' },
  { name: 'CorelDRAW', src: '/Icons/coraldraw.png' },
]

const competencies = [
  'Visual Storytelling',
  'Typography',
  'Color Theory',
  'Layout Design',
  '2D Animation',
  'Motion Graphics',
  'Video Editing',
  'Brand Communication',
  'Digital Marketing Design',
  'Social Media Design',
]

const ease = [0.22, 1, 0.36, 1] as const

const Tools = () => {
  return (
    <section id="tools" className="w-full overflow-hidden py-24 md:py-32">
      {/* Heading: two columns */}
      <div className="main-container grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
        <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          The tools behind <br className="hidden sm:block" />
          the creativity.
        </h2>
        <p className="max-w-xl text-base text-foreground/60 md:justify-self-end md:text-lg">
          A combination of technical expertise, creative thinking and industry-standard
          software to deliver high-quality visual experiences.
        </p>
      </div>

      {/* Tool logos */}
      <div className="main-container mt-14 md:mt-20">
        <ul className="grid grid-cols-5 gap-3 md:gap-6">
          {tools.map(({ name, src }, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
              className="group"
            >
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#0f0f0f] p-2 transition-transform duration-300 group-hover:-translate-y-1 md:rounded-3xl md:p-6">
                <Image
                  src={src}
                  alt={name}
                  width={512}
                  height={512}
                  className="h-auto w-full max-w-[160px] object-contain"
                />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Core competencies */}
      <div className="mt-16 md:mt-24">
        <p className="main-container mb-6 text-xs font-medium tracking-[0.3em] text-foreground/60 uppercase md:mb-8 md:text-sm">
          Core competencies
        </p>

        <ul className="sr-only">
          {competencies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          {/* Rendered twice so the -50% translate loops seamlessly. */}
          <div
            className="flex w-max animate-marquee gap-3 pr-3 md:gap-4 md:pr-4"
            style={{ ['--marquee-duration' as string]: '40s' }}
          >
            {[...competencies, ...competencies].map((item, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-3 rounded-full border border-foreground/15 px-6 py-3 text-sm font-medium whitespace-nowrap md:px-8 md:py-4 md:text-lg"
              >
                <span className="text-foreground/40">✦</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Tools
