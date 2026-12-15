import { ButtonLink } from '../../ui/Button'

const Cta = () => {
  return (
    <section
      id="cta"
      className="relative flex min-h-svh w-full items-center overflow-hidden text-white [clip-path:inset(0)]"
    >
      <video
        className="pointer-events-none fixed inset-0 -z-10 h-svh w-full object-cover"
        src="/videos/cta-section.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/50 to-black/70"
      />

      <div className="main-container flex flex-col items-center py-32 text-center">
        <h2 className="text-[clamp(2.5rem,7vw,6.5rem)] leading-[1.05] font-semibold tracking-tight">
          Creativity Never <br />
          Stands Still.
        </h2>

        <p className="mt-6 max-w-xl text-base text-white/75 md:mt-8 md:text-lg">
          A glimpse into my creative world — where design, movement and storytelling
          come together.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <ButtonLink href="/portfolio" variant="light">
            Explore my work
          </ButtonLink>
          <ButtonLink href="/contact-me" variant="ghost-light">
            Let&apos;s Talk
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

export default Cta
