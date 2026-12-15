import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ButtonLink } from '../ui/Button'
import DotField from '../ui/DotField'
import {
  FooterContact,
  FooterElsewhere,
  FooterHeadline,
  FooterServices,
  footerLinkClass,
} from './FooterParts'

const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-me' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact-me' },
]

const FooterColumn = ({ title, children }: { title: string; children: ReactNode }) => (
  <nav aria-label={title} className="grid content-start gap-2.5">
    <h2 className="mb-1.5 text-xs tracking-normal text-foreground/55 uppercase">{title}</h2>
    {children}
  </nav>
)

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto w-full overflow-clip bg-paper pt-[clamp(4rem,3.1256rem+3.5874vw,7rem)] text-foreground">
      <div className="main-container">
        {/* Closing call to action */}
        <div className="grid gap-[clamp(1.5rem,1.06rem+1.79vw,3rem)] pb-[clamp(4rem,3.1256rem+3.5874vw,7rem)]">
          <FooterHeadline
            lines={[{ text: 'Have an idea in mind?' }, { text: "Let's bring it to life.", soft: true }]}
          />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact-me" caption="Tell me about your idea">
              Start a project
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary">
              See the work
            </ButtonLink>
          </div>
        </div>

        {/* Brand + link columns */}
        <div className="grid grid-cols-2 gap-x-[clamp(1.5rem,1.06rem+1.79vw,3rem)] gap-y-[clamp(2.25rem,1.74rem+2.09vw,4rem)] border-t border-foreground/12 py-[clamp(2.25rem,1.74rem+2.09vw,4rem)] lg:grid-cols-[2fr_repeat(4,minmax(0,1fr))]">
          <div className="col-span-full grid content-start gap-4 lg:col-span-1">
            <Link href="/" aria-label="Jijith R Nair – Home" className="w-fit">
              <Image
                src="/Logo/jijithrnair-logo.png?v=20261214"
                alt="Jijith"
                width={1905}
                height={910}
                className="h-8 w-auto dark:hidden"
              />
              <Image
                src="/Logo/jijithrnair-logo-white.png?v=20261214"
                alt="Jijith"
                width={1905}
                height={910}
                className="hidden h-8 w-auto dark:block"
              />
            </Link>
            <p className="max-w-[22rem] text-foreground/55">
              Multimedia designer &amp; visual storyteller. Creating meaningful visuals and bringing ideas to life.
            </p>
          </div>

          <FooterColumn title="Explore">
            {exploreLinks.map(({ label, href }, i) => (
              <Link key={href} href={href} className={footerLinkClass}>
                <span className="mr-2 text-xs text-foreground/40 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            <FooterServices />
          </FooterColumn>

          <FooterColumn title="Elsewhere">
            <FooterElsewhere />
          </FooterColumn>

          <FooterColumn title="Contact">
            <FooterContact />
          </FooterColumn>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-foreground/12 py-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)] text-[0.8125rem] text-foreground/55">
          <span>© {year} Jijith R. Nair — All rights reserved.</span>
          <span>Designed with creativity and purpose.</span>
        </div>
      </div>

      {/* Dotted wordmark: assembles on view, scatters under the cursor */}
      <DotField
        source={{ text: 'JIJITH R NAIR' }}
        className="mt-[clamp(0.75rem,0.53rem+0.9vw,1.5rem)] aspect-[590/105] w-full text-foreground"
      />
    </footer>
  )
}

export default Footer
