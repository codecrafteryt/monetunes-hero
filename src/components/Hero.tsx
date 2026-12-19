import { useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { DEMO } from '../links'
import { Orbit, type Phase } from './Orbit'
import { RoyaltySearch } from './RoyaltySearch'

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}
const lift: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const headline = ['Find', 'royalties', 'you’re', 'owed.']

const promises = [
  { strong: '200+ societies', rest: 'scanned worldwide' },
  { strong: '100% ownership', rest: 'stays with you' },
  { strong: 'No subscription,', rest: 'no upfront fee' },
]

export function Hero() {
  const [phase, setPhase] = useState<Phase>('idle')

  return (
    <section id="top" className="relative flex min-h-dvh flex-col overflow-hidden">
      {/* Keeps the nav readable where the scanner passes behind it. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-36 bg-linear-to-b from-canvas from-35% to-transparent md:block" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 md:justify-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 pt-28 md:w-[46%] md:py-28"
        >
          <h1 className="text-display font-extrabold">
            {headline.map((word) => (
              // The padding leaves room for descenders inside the clip.
              <span key={word} className="mr-[0.22em] -mb-[0.16em] inline-block overflow-clip pb-[0.16em]">
                <motion.span variants={lift} className="inline-block">
                  {word === 'owed.' ? (
                    <>
                      <span className="text-brand">owed</span>.
                    </>
                  ) : (
                    word
                  )}
                </motion.span>{' '}
              </span>
            ))}
          </h1>
          <motion.p
            variants={rise}
            className="mt-6 max-w-[44ch] leading-relaxed text-fg-secondary md:mt-8 lg:text-xl lg:leading-8"
          >
            Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
            ownership.
          </motion.p>
          <motion.div variants={rise} className="mt-8 max-w-xl lg:mt-10">
            <RoyaltySearch phase={phase} onPhaseChange={setPhase} />
          </motion.div>
          <motion.div variants={rise} className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-sm text-fg-secondary">Label, publisher or manager?</span>
            <a href={DEMO} className="btn btn-outline h-9 px-3.5 text-[13px]">
              Book a demo
            </a>
          </motion.div>
        </motion.div>

        {/* Phones show the top of the scanner, rising from behind the strip below. */}
        <div className="pointer-events-none relative mt-10 h-[84vw] md:absolute md:top-[55%] md:left-1/2 md:mt-0 md:h-auto md:-translate-y-1/2">
          <Orbit
            phase={phase}
            className="absolute left-1/2 -ml-[60vw] w-[120vw] md:static md:ml-4 md:w-[82vw] lg:w-[min(60vw,54rem)]"
          />
        </div>
      </div>

      <div className="relative z-10 border-t border-fg/10 bg-canvas">
        <ul className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-fg-secondary sm:flex-row sm:justify-between lg:text-base">
          {promises.map((promise) => (
            <li key={promise.strong}>
              <strong className="font-semibold text-fg">{promise.strong}</strong> {promise.rest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
