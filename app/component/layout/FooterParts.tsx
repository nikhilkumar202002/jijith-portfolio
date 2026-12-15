'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { CONTACT_EMAIL, socialLinks } from '@/app/data/contact'
import { API_ENDPOINTS } from '@/app/lib/api'
import { useServices, useSettings } from '@/app/lib/hooks'

export const footerLinkClass = 'footer-link transition-colors duration-150 hover:text-foreground'

const ease = [0.22, 1, 0.36, 1] as const

const useContact = () => {
  const { data: settings } = useSettings()
  return {
    email: settings?.email || CONTACT_EMAIL,
    phone: settings?.phone ?? null,
    hasCv: Boolean(settings?.cv_url),
  }
}

/** Two-line headline (one line each, never wrapping) whose lines slide up out of a mask when the footer scrolls into view. */
export const FooterHeadline = ({ lines }: { lines: { text: string; soft?: boolean }[] }) => (
  <motion.h2
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.6 }}
    aria-label={lines.map((line) => line.text).join(' ')}
    className="text-[clamp(1.75rem,7.4vw,5.0625rem)] leading-[0.95] font-medium tracking-[-0.05em] whitespace-nowrap"
  >
    {lines.map(({ text, soft }, i) => (
      <span key={text} aria-hidden="true" className="-mb-[0.08em] block overflow-clip pb-[0.08em]">
        <motion.span
          variants={{
            hidden: { y: '105%' },
            show: { y: '0%', transition: { duration: 1, ease, delay: i * 0.09 } },
          }}
          className={`block motion-reduce:transform-none! ${soft ? 'text-foreground/45' : ''}`}
        >
          {text}
        </motion.span>
      </span>
    ))}
  </motion.h2>
)

export const FooterServices = () => {
  const { data: services } = useServices()

  if (!services?.length) {
    return (
      <Link href="/services" className={footerLinkClass}>
        All services
      </Link>
    )
  }

  return services.map(({ slug, name, anchor }) => (
    <Link key={slug} href={anchor} className={footerLinkClass}>
      {name}
    </Link>
  ))
}

export const FooterElsewhere = () => {
  const { email } = useContact()

  return socialLinks.map(({ label, href }) => {
    const url = label === 'Email' ? `mailto:${email}` : href
    return (
      <a
        key={label}
        href={url}
        {...(url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={footerLinkClass}
      >
        {label}
      </a>
    )
  })
}

export const FooterContact = () => {
  const { email, phone, hasCv } = useContact()

  return (
    <>
      <a href={`mailto:${email}`} className={`${footerLinkClass} break-all`}>
        {email}
      </a>
      {phone && (
        <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={footerLinkClass}>
          {phone}
        </a>
      )}
      {hasCv && (
        <a href={API_ENDPOINTS.cvDownload} download className={footerLinkClass}>
          Download CV
        </a>
      )}
    </>
  )
}
