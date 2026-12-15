'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, socialLinks } from '@/app/data/contact'
import { getSettings } from '@/app/lib/api'
import { useServices } from '@/app/lib/hooks'

const ease = [0.22, 1, 0.36, 1] as const

const fieldClass =
  'w-full rounded-2xl border border-foreground/15 bg-transparent px-5 py-4 text-base outline-none transition-colors duration-300 placeholder:text-foreground/40 focus:border-foreground'

const ContactSection = () => {
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState(CONTACT_EMAIL)
  const [phone, setPhone] = useState<string | null>(null)
  const { data: services } = useServices()

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    getSettings({ signal })
      .then((settings) => {
        if (settings.email) setEmail(settings.email)
        setPhone(settings.phone)
      })
      .catch((error) => {
        if (!signal.aborted) console.error('Failed to load contact settings', error)
      })

    return () => controller.abort()
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const service = String(data.get('service') ?? '')
    const message = String(data.get('message') ?? '')

    const subject = `Project enquiry${service ? ` – ${service}` : ''} from ${name}`
    const body = [`Name: ${name}`, `Email: ${email}`, ...(service ? [`Service: ${service}`] : []), '', message]
      .join('\n')

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="w-full py-20 md:py-28">
      <div className="main-container grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col gap-10"
        >
          <div>
            <h2 className="text-[clamp(2rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight">
              Have a project <br className="hidden sm:block" />
              in mind?
            </h2>
            <p className="mt-5 max-w-md text-base text-foreground/60 md:text-lg">
              Tell me a little about what you need, whether it&apos;s a reel, a brand or a
              full campaign, and I&apos;ll get back to you within 1–2 working days.
            </p>
          </div>

          <a
            href={`mailto:${email}`}
            className="group flex items-center justify-between gap-4 rounded-3xl bg-foreground p-6 text-background md:p-8"
          >
            <span>
              <span className="block text-sm text-background/60">Email me directly</span>
              <span className="mt-1 block text-xl font-semibold break-all md:text-2xl">
                {email}
              </span>
            </span>
            <ArrowUpRight
              size={24}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {phone && (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="group -mt-6 flex items-center justify-between gap-4 rounded-3xl border border-foreground/15 p-6 transition-colors duration-300 hover:border-foreground md:p-8"
            >
              <span>
                <span className="block text-sm text-foreground/60">Or give me a call</span>
                <span className="mt-1 block text-xl font-semibold md:text-2xl">{phone}</span>
              </span>
              <ArrowUpRight
                size={24}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}

          <div>
            <p className="text-xs font-medium tracking-[0.3em] text-foreground/50 uppercase">
              Find me online
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {socialLinks
                .filter(({ label }) => label !== 'Email')
                .map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                    >
                      <Icon size={16} />
                      {label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="flex flex-col gap-4 rounded-[28px] bg-foreground/[0.03] p-6 md:gap-5 md:p-10"
        >
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">What do you need?</span>
            <select name="service" defaultValue="" className={`${fieldClass} appearance-none`}>
              <option value="">Select a service</option>
              {services?.map(({ slug, name }) => (
                <option key={slug} value={name}>
                  {name}
                </option>
              ))}
              <option value="Something else">Something else</option>
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">Project details</span>
            <textarea
              name="message"
              required
              rows={6}
              placeholder="Goals, timeline, budget and anything else I should know"
              className={`${fieldClass} resize-y`}
            />
          </label>

          <button
            type="submit"
            className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
          >
            Send message
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          <p aria-live="polite" className="text-sm text-foreground/60">
            {sent
              ? 'Your email app should open with the message ready to send.'
              : 'Submitting opens your email app with your message filled in.'}
          </p>
        </motion.form>
      </div>
    </section>
  )
}

export default ContactSection
