import Image from 'next/image'
import Link from 'next/link'
import ServicesMenu from './ServicesMenu'

const navLinks = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact-me' },
]

const Header = () => {
  return (
    <header className="relative z-50 w-full bg-background">
      <div className="main-container flex items-center justify-between py-5">
        <Link href="/" aria-label="Jijith R Nair – Home" className="shrink-0">
          <Image
            src="/Logo/jijithrnair-logo.png?v=20261214"
            alt="Jijith"
            width={1905}
            height={910}
            loading="eager"
            className="h-5 w-auto md:h-7 dark:hidden"
          />
          <Image
            src="/Logo/jijithrnair-logo-white.png?v=20261214"
            alt="Jijith"
            width={1905}
            height={910}
            loading="eager"
            className="hidden h-5 w-auto md:h-7 dark:block"
          />
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            <li>
              <Link href="/about-me" className="transition-opacity hover:opacity-70">
                About
              </Link>
            </li>
            <ServicesMenu />
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-opacity hover:opacity-70">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact-me"
          className="rounded-full bg-foreground px-6 py-2.5 text-background transition-opacity hover:opacity-80"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </header>
  )
}

export default Header
