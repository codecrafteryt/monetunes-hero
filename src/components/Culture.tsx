import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import topPublisher from '../assets/top-publisher.avif'
import { Reveal } from './Reveal'
import { Title } from './Words'

export function Culture() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center 45%'] })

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
        {[0, 1, 2, 3, 4, 5].map((echo) => (
          <Wave key={echo} echo={echo} progress={scrollYProgress} />
        ))}
      </svg>

      <div className="wrap relative grid items-center gap-16 md:grid-cols-[3fr_2fr] lg:gap-24">
        <Reveal>
          <Title>Built for the speed of culture</Title>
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

// Each echo trails the line above it, like a sound fading out.
function Wave({ echo, progress }: { echo: number; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [echo * 0.06, 0.7 + echo * 0.06], [0, 1])

  return (
    <motion.path
      d="M0 600C180 596 260 610 420 592S640 600 760 572s180-30 260-120S1150 140 1440-60"
      transform={`translate(${echo * 26} ${echo * 18})`}
      style={{ pathLength }}
      className="stroke-brand"
      strokeOpacity={1 - echo * 0.16}
      strokeWidth={echo === 0 ? 4 : 2}
      vectorEffect="non-scaling-stroke"
    />
  )
}
