import Image from 'next/image'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { FaBehance, FaLinkedinIn } from 'react-icons/fa6'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

// TODO: replace the placeholder URLs with the real profile links and email address.
const socialLinks = [
  { label: 'Behance', href: 'https://www.behance.net/', icon: FaBehance },
  { label: 'Email', href: 'mailto:hello@example.com', icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
]

// Cached so the year is computed when the page is rendered/revalidated,
// which keeps the footer prerenderable with Cache Components enabled.
async function CopyrightYear() {
  'use cache'
  return new Date().getFullYear()
}

const Footer = () => {
  return (
    <footer className="mt-auto w-full bg-[#111111] text-white">
      <div className="main-container pt-14 md:pt-20">
        {/* Top row: logo + CTA */}
        <div className="flex items-center justify-between gap-6">
          <Link href="/" aria-label="Jijith R Nair – Home" className="flex items-start gap-0.5">
            <Image
              src="/Logo/jijithrnair-logo-white.png"
              alt="Jijith"
              width={1905}
              height={910}
              className="h-9 w-auto md:h-10"
            />
            <span className="text-xs leading-none">®</span>
          </Link>

          <Link
            href="#contact"
            className="bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-80"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Middle row: tagline + link columns */}
        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-xs text-sm leading-relaxed text-white/70">
            <p className="text-white">Multimedia Designer &amp; Visual Storyteller.</p>
            <p className="mt-1">Creating meaningful visuals. Bringing ideas to life.</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <nav aria-label="Quick links">
              <h2 className="text-sm font-medium">Quick Links</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-medium">Connect</h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex items-center gap-3 transition-colors hover:text-white"
                    >
                      <Icon size={16} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p>
            © <CopyrightYear /> Jijith R. Nair. All rights reserved.
          </p>
          <p>Designed with creativity and purpose.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
