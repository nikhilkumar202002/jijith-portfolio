'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '@/app/data/services'

const ease = [0.22, 1, 0.36, 1] as const

const ServiceList = () => {
  return (
    <section className="w-full py-16 md:py-24">
      <nav aria-label="Services" className="main-container">
        <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
          {services.map(({ slug, title }) => (
            <li key={slug}>
              <a
                href={`#${slug}`}
                className="block rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background md:px-6"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="main-container mt-16 flex flex-col gap-4 md:mt-24 md:gap-6">
        {services.map(
          ({ slug, title, description, details, deliverables, tools, icon: Icon }, i) => (
            <motion.li
              key={slug}
              id={slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease }}
              className="group scroll-mt-8 rounded-[28px] border border-foreground/10 bg-foreground/[0.03] p-6 transition-colors duration-300 hover:border-foreground/30 md:p-10 lg:p-12"
            >
              <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
                <div className="flex flex-col justify-between gap-10">
                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:scale-110">
                      <Icon size={24} strokeWidth={1.75} />
                    </span>
                    <span className="text-sm font-medium text-foreground/40 lg:hidden">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <span className="hidden text-sm font-medium text-foreground/40 lg:block">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.05] font-semibold tracking-tight">
                      {title}
                    </h2>
                    <p className="mt-4 max-w-md text-base text-foreground/60 md:text-lg">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <p className="text-base leading-relaxed text-foreground/80 md:text-lg">
                    {details}
                  </p>

                  <div>
                    <h3 className="text-xs font-medium tracking-[0.3em] text-foreground/50 uppercase">
                      What you get
                    </h3>
                    <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm md:text-base">
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                            <Check size={12} strokeWidth={2.5} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-6 border-t border-foreground/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-sm text-foreground/50">Tools</span>
                      {tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-foreground/15 px-3 py-1 text-xs font-medium md:text-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/contact-me"
                      className="group/cta inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
                    >
                      Start a project
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.li>
          )
        )}
      </ol>
    </section>
  )
}

export default ServiceList
