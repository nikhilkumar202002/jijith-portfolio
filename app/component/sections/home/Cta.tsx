import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const Cta = () => {
  return (
    // clip-path clips the fixed video to this section, so the section acts as a
    // window that scrolls over a video that stays fixed to the viewport.
    <section
      id="cta"
      className="relative flex min-h-svh w-full items-center overflow-hidden text-white [clip-path:inset(0)]"
    >
      {/* Fixed background video */}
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

      {/* Overlay for text contrast */}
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
          <Link
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-black transition-transform duration-300 hover:scale-[1.03]"
          >
            Explore my work
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Cta
