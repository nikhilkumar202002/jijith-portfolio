import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import {
  BackToTop,
  FooterContactList,
  FooterEmail,
  FooterServices,
  FooterSocials,
  LinkArrow,
  linkClass,
} from './FooterParts'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-me' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact-me' },
]

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-5 text-xs font-medium tracking-[0.25em] text-white/40 uppercase">{children}</h2>
)

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative isolate mt-auto w-full overflow-hidden bg-[#0a0a0a] text-white">
      {/* Soft glow behind the call to action */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-120 w-225 -translate-x-1/2 rounded-full bg-white/4 blur-3xl"
      />

      <div className="main-container pt-20 md:pt-28">
        {/* Call to action */}
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-white/50 uppercase md:text-sm">
              <span className="h-px w-8 bg-white/30" />
              Have a project in mind?
            </p>
            <h2 className="text-[clamp(2.5rem,6.5vw,6rem)] leading-[0.95] font-semibold tracking-tight">
              Let&apos;s create
              <br />
              something <span className="text-white/35">together.</span>
            </h2>
            <div className="mt-8 md:mt-10">
              <FooterEmail />
            </div>
          </div>

          <Link
            href="/contact-me"
            className="group relative flex size-36 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-black md:size-44"
          >
            <span className="absolute inset-0 scale-0 rounded-full bg-neutral-300 transition-transform duration-500 ease-out group-hover:scale-100" />
            <span className="relative flex flex-col items-center gap-1 text-sm font-semibold md:text-base">
              <ArrowUpRight
                size={26}
                className="transition-transform duration-500 group-hover:rotate-45"
              />
              Let&apos;s Talk
            </span>
          </Link>
        </div>

        {/* Link columns */}
        <div className="mt-20 grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 md:mt-28 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Jijith R Nair – Home" className="inline-flex items-start gap-0.5">
              <Image
                src="/Logo/jijithrnair-logo-white.png?v=20261214"
                alt="Jijith"
                width={1905}
                height={910}
                className="h-9 w-auto md:h-10"
              />
              <span className="text-xs leading-none">®</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Multimedia Designer &amp; Visual Storyteller. Creating meaningful visuals and bringing ideas to
              life.
            </p>
            <div className="mt-7">
              <FooterSocials />
            </div>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <ColumnTitle>Navigate</ColumnTitle>
            <ul className="space-y-3 text-sm">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                    <LinkArrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <ColumnTitle>Services</ColumnTitle>
            <FooterServices />
          </nav>

          <div className="lg:col-span-3">
            <ColumnTitle>Get in touch</ColumnTitle>
            <FooterContactList />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p>© {year} Jijith R. Nair. All rights reserved.</p>
          <p className="hidden md:block">Designed with creativity and purpose.</p>
          <BackToTop />
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none mb-[-0.18em] bg-linear-to-b from-white/15 to-transparent bg-clip-text text-center text-[11.5vw] leading-[0.9] font-bold tracking-tighter whitespace-nowrap text-transparent uppercase select-none"
      >
        Jijith R Nair
      </p>
    </footer>
  )
}

export default Footer
