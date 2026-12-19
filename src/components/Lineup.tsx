import { useRef, type CSSProperties } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react'
import dipItLow from '../assets/covers/dip-it-low.webp'
import losIlluminaty from '../assets/covers/los-illuminaty.webp'
import mamazota from '../assets/covers/mamazota.webp'
import robertaFlack from '../assets/covers/roberta-flack.webp'
import theDay from '../assets/covers/the-day.webp'
import { lineup } from '../content'
import { Title } from './Words'

const gold = { '--metal': '#d9a93a', '--metal-dark': '#8a6414' } as CSSProperties
const platinum = { '--metal': '#b9bec6', '--metal-dark': '#6d737c' } as CSSProperties

const spotify = 'https://open.spotify.com'
const records = [
  {
    title: 'Los Illuminaty',
    artist: 'Rochy RD, Anuel AA',
    award: '3× Platinum',
    metal: platinum,
    cover: losIlluminaty,
    href: `${spotify}/track/4WOmUK3ngIuHqqdgka0DN2`,
  },
  {
    title: 'Dip It Low',
    artist: 'Christina Milian',
    award: 'Gold',
    metal: gold,
    cover: dipItLow,
    href: `${spotify}/track/73JCugW0hKqzGYGwXHVzQ4`,
  },
  {
    title: 'The Day',
    artist: 'Babyface',
    award: 'Platinum',
    metal: platinum,
    cover: theDay,
    href: `${spotify}/album/51VhstGjVTB8nphbGziaQ1`,
  },
  {
    title: 'Mamazota',
    artist: 'Arlene MC',
    award: 'Platinum',
    metal: platinum,
    cover: mamazota,
    href: `${spotify}/track/4jFmNWISldJaPH8EA23gxb`,
  },
  {
    title: 'Roberta Flack & Donny Hathaway',
    artist: 'Self-titled album',
    award: 'Gold',
    metal: gold,
    cover: robertaFlack,
    href: `${spotify}/album/15nqRcBUxDibLLkhnsyqyl`,
  },
]

export function Lineup() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  // The faster the scroll, the more the names lean into it.
  const reducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const speed = useVelocity(scrollY)
  const lean = useSpring(useTransform(speed, [-3000, 3000], reducedMotion ? [0, 0] : [10, -10]), {
    stiffness: 180,
    damping: 28,
  })

  return (
    <section ref={ref} className="overflow-hidden py-24 md:py-36">
      <div className="wrap">
        <Title className="max-w-[20ch]">100K+ songs from the biggest names in music.</Title>
      </div>

      <motion.div style={{ skewX: lean }} className="mt-14 space-y-1 md:mt-20">
        {lineup.map((names, i) => (
          <NameRow key={names[0]} names={names} progress={scrollYProgress} reverse={i === 1} />
        ))}
      </motion.div>

      <div className="wrap mt-20 md:mt-28">
        <p className="text-lg text-fg-secondary">Certified gold and platinum by RIAA</p>
        <ul className="-mx-6 mt-8 flex snap-x gap-10 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-8 lg:overflow-visible lg:px-0">
          {records.map((record, i) => (
            <li key={record.title} className="w-52 shrink-0 snap-center lg:w-auto">
              <a href={record.href} className="group block">
                <div className="relative mr-[24%] aspect-square">
                  <motion.div
                    className="absolute inset-[3%]"
                    initial={{ x: 0 }}
                    whileInView={{ x: '28%' }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                  >
                    <div className="disc size-full" style={record.metal} />
                  </motion.div>
                  <img src={record.cover} alt="" loading="lazy" className="relative size-full object-cover" />
                </div>
                <h3 className="mt-5 leading-snug font-semibold">{record.title}</h3>
                <p className="mt-1 text-sm text-fg-secondary">{record.artist}</p>
                <p className="mt-3 text-sm font-semibold text-(--metal)" style={record.metal}>
                  {record.award}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

type NameRowProps = { names: string[]; progress: MotionValue<number>; reverse: boolean }

// Tied to the scroll instead of a timer, so the names move only when the reader does.
function NameRow({ names, progress, reverse }: NameRowProps) {
  const x = useTransform(progress, [0, 1], reverse ? ['-38%', '-8%'] : ['0%', '-34%'])

  return (
    <motion.p
      style={{ x }}
      className="w-max text-[clamp(2.75rem,8vw,7.5rem)] leading-[1.08] font-extrabold tracking-[-0.045em] whitespace-nowrap"
    >
      {names.map((name, i) => (
        <span
          key={name}
          className={`mr-[0.5em] transition-colors duration-300 hover:text-brand ${i % 2 ? 'text-fg/25' : ''}`}
        >
          {name}
        </span>
      ))}
    </motion.p>
  )
}
