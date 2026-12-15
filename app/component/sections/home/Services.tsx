'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { serviceIcon } from '@/app/data/serviceIcons'
import { useServices } from '@/app/lib/hooks'

const PIN_QUERY = '(min-width: 768px)'

const cardClass =
  'flex h-[340px] w-[80vw] max-w-[380px] shrink-0 snap-start scroll-ml-5 flex-col justify-between rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-7 md:h-[380px] md:w-[380px] md:p-8'

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)

  const [distance, setDistance] = useState(0)
  const { status, data: services } = useServices()

  useEffect(() => {
    const media = window.matchMedia(PIN_QUERY)

    const measure = () => {
      const track = trackRef.current
      const viewport = viewportRef.current
      if (!track || !viewport || !media.matches) {
        setDistance(0)
        return
      }
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth))
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (trackRef.current) observer.observe(trackRef.current)
    if (viewportRef.current) observer.observe(viewportRef.current)
    media.addEventListener('change', measure)

    return () => {
      observer.disconnect()
      media.removeEventListener('change', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  const pinned = distance > 0

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full overflow-x-clip"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        className={`flex flex-col justify-center gap-12 py-20 md:gap-16 ${
          pinned ? 'sticky top-0 h-svh overflow-hidden' : ''
        }`}
      >
        <div className="main-container grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
            Creative solutions that <br className="hidden sm:block" />
            make an impact.
          </h2>
          <div className="flex max-w-xl flex-col items-start gap-6 md:justify-self-end">
            <p className="text-base text-foreground/60 md:text-lg">
              Combining creativity, technology and strategic thinking to deliver visual
              content that captures attention and strengthens brand communication.
            </p>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
            >
              View all services
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {(status === 'error' || services?.length === 0) && (
          <p className="main-container text-foreground/60">
            {status === 'error'
              ? 'Services could not be loaded right now. Please refresh the page.'
              : 'Services will be listed here soon.'}
          </p>
        )}

        <div
          ref={viewportRef}
          className="overflow-x-auto [scrollbar-width:none] md:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          <motion.ul
            ref={trackRef}
            style={{ x }}
            className="flex w-max snap-x snap-mandatory gap-5 px-5 md:snap-none md:gap-6 md:px-[45px] lg:px-[95px]"
          >
            {status === 'success'
              ? services.map(({ slug, name, description }, i) => {
                  const Icon = serviceIcon(slug)
                  return (
                    <li
                      key={slug}
                      className={`group ${cardClass} transition-colors duration-300 hover:border-foreground/30`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground/50">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex size-12 items-center justify-center rounded-full border border-foreground/10 transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                          <Icon size={20} strokeWidth={1.75} />
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                          {name}
                        </h3>
                        <p className="mt-3 line-clamp-4 text-foreground/60">{description}</p>
                      </div>
                    </li>
                  )
                })
              : status === 'loading' &&
                Array.from({ length: 4 }, (_, i) => (
                  <li key={i} aria-hidden="true" className={`${cardClass} animate-pulse`}>
                    <div className="flex items-center justify-between">
                      <span className="h-4 w-6 rounded bg-foreground/10" />
                      <span className="size-12 rounded-full bg-foreground/10" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <span className="h-7 w-2/3 rounded bg-foreground/10" />
                      <span className="h-4 w-full rounded bg-foreground/10" />
                      <span className="h-4 w-5/6 rounded bg-foreground/10" />
                    </div>
                  </li>
                ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

export default Services
