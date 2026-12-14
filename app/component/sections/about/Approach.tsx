'use client'

import { motion } from 'motion/react'
import { Compass, Eye, MessageCircle, Zap, type LucideIcon } from 'lucide-react'

type Principle = {
  title: string
  description: string
  icon: LucideIcon
}

const principles: Principle[] = [
  {
    title: 'Story first',
    description:
      'Every frame and layout starts with the message. Visuals exist to make an idea clear and memorable.',
    icon: MessageCircle,
  },
  {
    title: 'Strategy-led',
    description:
      'A marketing background means designs are built around the audience, the platform and the goal.',
    icon: Compass,
  },
  {
    title: 'Detail obsessed',
    description:
      'Typography, colour, timing and easing are refined until the result feels effortless.',
    icon: Eye,
  },
  {
    title: 'Made to move',
    description:
      'From static to motion, work is designed to adapt across print, social and video formats.',
    icon: Zap,
  },
]

const ease = [0.22, 1, 0.36, 1] as const

const Approach = () => {
  return (
    <section id="approach" className="w-full bg-[#0a0a0a] py-24 text-white md:py-32">
      <div className="main-container grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
        <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
          How I approach <br className="hidden sm:block" />
          every project.
        </h2>
        <p className="max-w-xl text-base text-white/60 md:justify-self-end md:text-lg">
          A few principles that guide the work, from the first sketch to the final
          export.
        </p>
      </div>

      <ul className="main-container mt-14 grid gap-3 sm:grid-cols-2 md:mt-20 md:gap-6 lg:grid-cols-4">
        {principles.map(({ title, description, icon: Icon }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease }}
            className="group flex min-h-[300px] flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-white/30 md:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <span className="text-sm text-white/40">0{i + 1}</span>
            </div>

            <div>
              <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">
                {description}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

export default Approach
