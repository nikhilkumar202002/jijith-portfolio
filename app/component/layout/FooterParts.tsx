'use client'

import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, socialLinks } from '@/app/data/contact'
import { useServices, useSettings } from '@/app/lib/hooks'

const linkClass = 'group inline-flex items-center gap-1.5 text-white/60 transition-colors duration-300 hover:text-white'

const LinkArrow = () => (
  <ArrowUpRight
    size={14}
    className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
  />
)

const useContact = () => {
  const { data: settings } = useSettings()
  return { email: settings?.email || CONTACT_EMAIL, phone: settings?.phone ?? null }
}

export const FooterEmail = () => {
  const { email } = useContact()

  return (
    <a
      href={`mailto:${email}`}
      className="group relative inline-flex max-w-full items-center gap-3 text-[clamp(1.1rem,2.6vw,2rem)] font-medium break-all text-white/80 transition-colors duration-300 hover:text-white"
    >
      {email}
      <ArrowUpRight
        className="size-[1em] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
    </a>
  )
}

export const FooterSocials = () => {
  const { email } = useContact()

  return (
    <ul className="flex gap-3">
      {socialLinks.map(({ label, href, icon: Icon }) => {
        const url = label === 'Email' ? `mailto:${email}` : href
        const external = url.startsWith('http')
        return (
          <li key={label}>
            <a
              href={url}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
            >
              <Icon size={17} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export const FooterServices = () => {
  const { data: services } = useServices()

  return (
    <ul className="space-y-3 text-sm">
      {services?.length ? (
        services.map(({ slug, name, anchor }) => (
          <li key={slug}>
            <Link href={anchor} className={linkClass}>
              {name}
              <LinkArrow />
            </Link>
          </li>
        ))
      ) : (
        <li>
          <Link href="/services" className={linkClass}>
            All services
            <LinkArrow />
          </Link>
        </li>
      )}
    </ul>
  )
}

export const FooterContactList = () => {
  const { email, phone } = useContact()

  return (
    <ul className="space-y-3 text-sm">
      <li>
        <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
          {email}
        </a>
      </li>
      {phone && (
        <li>
          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
            {phone}
          </a>
        </li>
      )}
    </ul>
  )
}

export const BackToTop = () => (
  <button
    type="button"
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
    }
    className="group inline-flex items-center gap-2 text-white/60 transition-colors duration-300 hover:text-white"
  >
    Back to top
    <span className="flex size-8 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
      <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </span>
  </button>
)

export { linkClass, LinkArrow }
