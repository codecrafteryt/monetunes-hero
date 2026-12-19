import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { APP } from '../links'

// x and y are where a payment floats before it is collected, in vw and vh from its line on the statement.
const payments = [
  { society: 'ASCAP', country: 'United States', paid: '$96.06', eur: 82.1, x: -9, y: 34, rotate: -11 },
  { society: 'PRS', country: 'United Kingdom', paid: '£55.98', eur: 64.35, x: 12, y: 8, rotate: 8 },
  { society: 'GEMA', country: 'Germany', paid: '€58.40', eur: 58.4, x: -13, y: -13, rotate: 6 },
  { society: 'JASRAC', country: 'Japan', paid: '¥7,515', eur: 41.75, x: 8, y: -20, rotate: -7 },
  { society: 'SOCAN', country: 'Canada', paid: 'C$60.26', eur: 37.2, x: 13, y: 18, rotate: 13 },
  { society: 'ABRAMUS', country: 'Brazil', paid: 'R$211.93', eur: 33.64, x: -12, y: 10, rotate: -5 },
  { society: 'SACEM', country: 'France', paid: '€28.90', eur: 28.9, x: 4, y: -26, rotate: 10 },
  { society: 'IPRS', country: 'India', paid: '₹2,016', eur: 19.2, x: -6, y: -12, rotate: -14 },
]

const FIRST = 0.26
const GAP = 0.035
const FLIGHT = 0.2
const lands = (i: number) => [FIRST + i * GAP, FIRST + i * GAP + FLIGHT]

const euros = (value: number) => `€${value.toFixed(2)}`

export function Story() {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32 })
  const finished = useMotionValue(1)
  const progress = reducedMotion ? finished : smooth

  const problem = useTransform(progress, [0.36, 0.46], [1, 0])
  const solution = useTransform(progress, [0.46, 0.56], [0, 1])
  const solutionY = useTransform(progress, [0.46, 0.56], [40, 0])
  const frame = useTransform(progress, [0.4, 0.55], [0, 1])
  const total = useTransform(() =>
    euros(
      payments.reduce((sum, payment, i) => {
        const [start, end] = lands(i)
        return sum + payment.eur * Math.min(Math.max((progress.get() - start) / (end - start), 0), 1)
      }, 0),
    ),
  )

  return (
    <section ref={ref} className={reducedMotion ? '' : 'h-[340vh]'}>
      <div className="sticky top-0 flex min-h-dvh items-center overflow-hidden pt-20 pb-4 md:pb-20">
        <div className="wrap grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-20">
          <div className={reducedMotion ? 'space-y-12' : 'relative z-10 grid items-center *:col-start-1 *:row-start-1'}>
            <motion.div style={reducedMotion ? undefined : { opacity: problem }}>
              <h2 className="text-title font-extrabold">Royalties are scattered across 200+ societies.</h2>
              <p className="mt-6 max-w-[42ch] text-fg-secondary lg:text-xl lg:leading-8">
                Each one pays in its own currency, on its own schedule. Anything it can’t match to you is left on the
                table.
              </p>
            </motion.div>
            <motion.div style={reducedMotion ? undefined : { opacity: solution, y: solutionY }}>
              <h2 className="text-title font-extrabold">
                Every royalty, finally <span className="text-brand">home</span>.
              </h2>
              <p className="mt-6 max-w-[42ch] text-fg-secondary lg:text-xl lg:leading-8">
                We register your songs with societies worldwide, match every payment to the right song, and pay it out
                in one monthly statement.
              </p>
              <a href={`${APP}/signup`} className="btn btn-primary mt-8 h-12 px-7 max-md:hidden">
                Find my royalties
              </a>
            </motion.div>
          </div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
            <motion.div
              style={{ opacity: frame }}
              className="absolute -inset-x-px inset-y-0 border border-fg/15 bg-surface"
            />
            <motion.p
              style={{ opacity: frame }}
              className="relative flex items-baseline justify-between px-5 pt-4 pb-3 md:pt-5 md:pb-4"
            >
              <span className="font-semibold">Monthly statement</span>
              <span className="text-sm text-fg-secondary">Example</span>
            </motion.p>
            <div className="relative">
              {payments.map((payment, i) => (
                <Ticket key={payment.society} payment={payment} flight={lands(i)} progress={progress} />
              ))}
            </div>
            <motion.p
              style={{ opacity: frame }}
              className="relative flex items-baseline justify-between px-5 pt-3 pb-4 font-semibold md:pt-5 md:pb-6"
            >
              Your balance
              <motion.span className="text-3xl font-extrabold tracking-tight tabular-nums">{total}</motion.span>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}

type TicketProps = { payment: (typeof payments)[number]; flight: number[]; progress: MotionValue<number> }

function Ticket({ payment, flight, progress }: TicketProps) {
  const [start, end] = flight
  const x = useTransform(progress, flight, [`${payment.x}vw`, '0vw'])
  const y = useTransform(progress, flight, [`${payment.y}vh`, '0vh'])
  const rotate = useTransform(progress, flight, [payment.rotate, 0])
  const outline = useTransform(progress, [end - 0.04, end], [1, 0])
  const foreign = useTransform(progress, [start + 0.1, start + 0.14], [1, 0])
  const converted = useTransform(progress, [start + 0.14, end], [0, 1])

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="relative flex h-[min(2.75rem,4.6svh)] items-center justify-between border-b border-fg/8 bg-surface px-5 md:h-13"
    >
      <motion.span style={{ opacity: outline }} className="absolute inset-0 border border-fg/25" />
      <span>
        <b className="font-semibold">{payment.society}</b>
        <span className="ml-2.5 text-sm text-fg-secondary">{payment.country}</span>
      </span>
      <span className="grid justify-items-end font-semibold tabular-nums *:col-start-1 *:row-start-1">
        <motion.span style={{ opacity: foreign }} className="text-brand-light">
          {payment.paid}
        </motion.span>
        <motion.span style={{ opacity: converted }}>{euros(payment.eur)}</motion.span>
      </span>
    </motion.div>
  )
}
