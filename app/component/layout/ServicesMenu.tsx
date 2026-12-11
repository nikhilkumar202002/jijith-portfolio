'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { services } from '@/app/data/services'

const CLOSE_DELAY = 150

const ServicesMenu = () => {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rootRef = useRef<HTMLLIElement>(null)
  const panelId = useId()

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }

  const openMenu = () => {
    cancelClose()
    setOpen(true)
  }

  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY)
  }

  // Close on Escape and on clicks outside the menu.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  useEffect(() => cancelClose, [])

  return (
    <li
      ref={rootRef}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 transition-opacity hover:opacity-70"
      >
        Services
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-y border-foreground/10 bg-background shadow-[0_24px_48px_-24px_rgba(0,0,0,0.25)]"
          >
            <div className="main-container grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {services.map(({ title, summary, href, icon: Icon }) => (
                  <li key={title}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className="group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-foreground/5"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-foreground/10 transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block font-medium">{title}</span>
                        <span className="mt-1 block text-sm text-foreground/60">
                          {summary}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col justify-between rounded-2xl bg-foreground p-6 text-background">
                <div>
                  <p className="text-sm text-background/60">Have a project in mind?</p>
                  <p className="mt-2 text-2xl leading-tight font-semibold">
                    Let&apos;s craft something memorable together.
                  </p>
                </div>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground"
                >
                  Start a project
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default ServicesMenu
