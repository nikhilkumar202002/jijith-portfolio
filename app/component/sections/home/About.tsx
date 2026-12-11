'use client'

import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'

const text =
  "I'm Jijith R. Nair, a multidisciplinary multimedia designer passionate about transforming ideas into meaningful visual experiences. With over 5 years of professional experience in graphic design, motion graphics and video editing, I create visually compelling content that connects brands with their audiences. My background in 3D Animation, Visual Effects and Marketing allows me to combine creative thinking with strategic communication. From static designs to dynamic animations, I focus on delivering work that looks exceptional and communicates effectively."

// Unfilled letters sit at this opacity until scrolled into view.
const DIM = 0.15

// Pre-compute each letter's position in the text so the fill runs in reading order.
const totalChars = text.length

const words = (() => {
  let index = 0
  return text.split(' ').map((word) => {
    const chars = word.split('').map((char) => ({ char, index: index++ }))
    index++ // account for the space
    return chars
  })
})()

type CharProps = {
  char: string
  index: number
  progress: MotionValue<number>
}

const Char = ({ char, index, progress }: CharProps) => {
  const start = index / totalChars
  const end = start + 1 / totalChars
  const opacity = useTransform(progress, [start, end], [DIM, 1])

  // Users who prefer reduced motion see the text fully filled.
  return (
    <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
      {char}
    </motion.span>
  )
}

const About = () => {
  const textRef = useRef<HTMLParagraphElement>(null)

  // 0 when the text's top reaches 80% down the viewport,
  // 1 when its bottom reaches 60% down the viewport.
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.8', 'end 0.6'],
  })

  return (
    <section id="about" className="w-full py-24 md:py-36">
      <div className="main-container flex flex-col items-center text-center">
        <p className="mb-10 text-xs font-medium tracking-[0.3em] text-foreground/60 uppercase md:mb-14 md:text-sm">
          About Me
        </p>

        <p
          ref={textRef}
          className="max-w-[1200px] text-[clamp(1.5rem,3.2vw,3rem)] leading-[1.25] font-medium tracking-tight"
        >
          {/* Full sentence for screen readers; animated letters are hidden from them. */}
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((word, w) => (
              <span key={w}>
                <span className="inline-block whitespace-nowrap">
                  {word.map(({ char, index }) => (
                    <Char
                      key={index}
                      char={char}
                      index={index}
                      progress={scrollYProgress}
                    />
                  ))}
                </span>
                {w < words.length - 1 && ' '}
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  )
}

export default About
