import { useRef, useState, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { SITE } from '../links'
import { Title } from './Words'

const COMMISSION = 0.15
const MIN = 100
const MAX = 10000

const terms = [
  { name: 'Upfront', value: '€0', detail: 'No subscription and no setup fee. Signing up is free.' },
  { name: 'Your existing income', value: 'Untouched', detail: 'Your distributor keeps paying you as usual.' },
  { name: 'Payouts', value: 'Monthly', detail: 'Paid once your balance reaches €50, in the currency you choose.' },
  { name: 'Minimum term', value: '1 year', detail: 'Then cancel anytime, with full data portability.' },
]

const euros = (value: number) => `€${Math.round(value).toLocaleString('en-US')}`

export function Deal() {
  const [collected, setCollected] = useState(1000)
  const fee = collected * COMMISSION

  // The section opens up from a panel to the full width of the page.
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 45%'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(0% 12% 0% 12%)', 'inset(0% 0% 0% 0%)'])

  return (
    <motion.section ref={ref} style={{ clipPath }} className="bg-brand py-24 text-white md:py-36">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <Title>Nothing upfront. We earn when you get paid.</Title>
          <p className="text-lg lg:text-xl">
            If we don’t collect anything for you, you pay nothing. That’s the whole model.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          <label className="block text-xl font-semibold md:text-2xl">
            If we collect <output className="tabular-nums">{euros(collected)}</output> for you
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={MIN}
              value={collected}
              onChange={(event) => setCollected(event.target.valueAsNumber)}
              style={{ '--fill': `${((collected - MIN) / (MAX - MIN)) * 100}%` } as CSSProperties}
              className="slider mt-4 block w-full focus-visible:outline-white"
            />
          </label>

          <div className="mt-8 flex h-44 md:h-64">
            <div className="flex w-[85%] flex-col justify-between bg-white p-5 text-brand md:p-8">
              <span className="text-[clamp(3rem,11vw,9.5rem)] leading-[0.85] font-extrabold tracking-[-0.06em] tabular-nums">
                {euros(collected - fee)}
              </span>
              <span className="font-semibold md:text-xl">is yours</span>
            </div>
            <div className="flex w-[15%] flex-col justify-between bg-canvas p-2.5 md:p-4 lg:p-6">
              <span className="font-bold tabular-nums max-md:[writing-mode:vertical-rl] md:text-xl lg:text-3xl">
                {euros(fee)}
              </span>
              <span className="text-sm max-md:[writing-mode:vertical-rl] md:text-base">our 15%</span>
            </div>
          </div>
          <p className="mt-4 text-sm">25% on sync placements. You keep full ownership and control of your songs.</p>
        </div>

        <dl className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((term) => (
            <div key={term.name} className="border-t border-white/40 pt-5">
              <dt>{term.name}</dt>
              <dd className="mt-1 text-3xl font-extrabold tracking-tight">{term.value}</dd>
              <dd className="mt-3">{term.detail}</dd>
            </div>
          ))}
        </dl>

        <a
          href={`${SITE}/pricing`}
          className="btn mt-12 h-12 bg-canvas px-7 text-white hover:bg-surface-hover focus-visible:outline-white"
        >
          See full pricing
        </a>
      </div>
    </motion.section>
  )
}
