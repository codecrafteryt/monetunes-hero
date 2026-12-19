import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import topPublisher from '../assets/top-publisher.avif'
import { Reveal } from './Reveal'

export function Culture() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center 45%'] })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-44">
      {/* A track going viral: flat for weeks, then straight up. */}
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 size-full max-md:opacity-30"
      >
        <motion.path
          d="M0 640C180 636 260 650 420 632S640 640 760 612s180-30 260-120S1150 180 1440-20"
          style={{ pathLength }}
          className="stroke-brand"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="wrap relative grid items-center gap-16 md:grid-cols-[3fr_2fr] lg:gap-24">
        <Reveal>
          <h2 className="text-title font-extrabold">Built for the speed of culture</h2>
          <p className="mt-8 max-w-[52ch] text-fg-secondary lg:text-xl lg:leading-8">
            Traditional royalty infrastructure is made for CDs and vinyl, not TikTok and streaming. It’s slow, unclear,
            and outdated.
          </p>
          <p className="mt-5 max-w-[52ch] lg:text-xl lg:leading-8">
            Monetunes was created for today’s music world, where a track can go viral overnight. By blending sharp music
            expertise with technology, we track, collect, and help scale catalogs that grow at the speed of culture.
          </p>
        </Reveal>
        <motion.img
          src={topPublisher}
          alt="Monetunes is in the top 1% of publishers on the Muso.AI charts"
          loading="lazy"
          width="674"
          height="674"
          className="mx-auto w-full max-w-sm"
          initial={{ opacity: 0, rotate: 10, y: 60 }}
          whileInView={{ opacity: 1, rotate: 3, y: 0 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          viewport={{ once: true, amount: 0.4 }}
        />
      </div>
    </section>
  )
}
