import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import dipItLow from '../assets/covers/dip-it-low.webp'
import losIlluminaty from '../assets/covers/los-illuminaty.webp'
import theDay from '../assets/covers/the-day.webp'
import { APP } from '../links'
import { Title } from './Words'

const songs = [
  { title: 'Los Illuminaty', artist: 'Rochy RD, Anuel AA', cover: losIlluminaty },
  { title: 'Dip It Low', artist: 'Christina Milian', cover: dipItLow },
  { title: 'The Day', artist: 'Babyface', cover: theDay },
]
const months = [10, 16, 14, 25, 32, 29, 46, 61, 78, 100]

const once = { once: true, amount: 0.6 } as const

const steps = [
  {
    title: 'Sign up',
    text: 'Create your account in under a minute.',
    tone: 'bg-fg text-canvas',
    scene: <SignUp />,
  },
  {
    title: 'Add your songs',
    text: 'Import your tracks or add your works manually.',
    tone: 'bg-brand text-white',
    scene: <AddSongs />,
  },
  {
    title: 'Track earnings',
    text: 'Receive royalty statements as they come in.',
    tone: 'bg-canvas text-fg',
    scene: <TrackEarnings />,
  },
]

export function Steps() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className="bg-fg text-canvas">
      <div className="wrap flex flex-wrap items-end justify-between gap-8 pt-24 pb-10 md:pt-36">
        <Title>Three steps. No guesswork.</Title>
        <a href={`${APP}/signup`} className="btn btn-primary h-12 px-7">
          Try now for free
        </a>
      </div>
      <ol ref={ref}>
        {steps.map((step, i) => (
          <Step key={step.title} {...step} index={i} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  )
}

type StepProps = {
  index: number
  title: string
  text: string
  tone: string
  scene: ReactNode
  progress: MotionValue<number>
}

// Every step fills the screen and stays there while the next one slides over it.
function Step({ index, title, text, tone, scene, progress }: StepProps) {
  const covered = useTransform(() => Math.min(Math.max(progress.get() * (steps.length - 1) - index, 0), 1))
  const scale = useTransform(covered, [0, 1], [1, 0.86])
  const opacity = useTransform(covered, [0, 1], [1, 0.2])

  return (
    <li className={`sticky top-0 h-svh overflow-hidden ${tone}`}>
      <motion.div
        style={{ scale, opacity }}
        className="wrap grid h-full content-center gap-8 pt-16 md:grid-cols-2 md:items-center md:gap-16"
      >
        <div className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-5">
          <span
            aria-hidden="true"
            className="row-span-2 block text-[clamp(6rem,25vw,24rem)] leading-[0.78] font-extrabold tracking-[-0.08em]"
          >
            {index + 1}
          </span>
          <h3 className="text-title font-extrabold max-md:self-end max-md:text-3xl md:mt-12">{title}</h3>
          <p className="max-md:self-start md:mt-4 lg:text-xl">{text}</p>
        </div>
        <div aria-hidden="true">{scene}</div>
      </motion.div>
    </li>
  )
}

function SignUp() {
  return (
    <div className="space-y-4 md:space-y-5">
      <div className="flex h-16 items-center border-2 border-canvas px-5 text-xl md:h-24 md:px-8 md:text-3xl">
        <motion.span
          className="overflow-hidden border-r-3 border-brand whitespace-nowrap"
          initial={{ width: 0 }}
          whileInView={{ width: 'auto' }}
          viewport={once}
          transition={{ duration: 1.2, delay: 0.2, ease: 'linear' }}
        >
          you@yourmusic.com
        </motion.span>
      </div>
      <motion.div
        className="grid h-16 place-items-center text-xl font-semibold text-white md:h-24 md:text-3xl"
        initial={{ backgroundColor: '#bdbdbd' }}
        whileInView={{ backgroundColor: '#d81a37' }}
        viewport={once}
        transition={{ delay: 1.4, duration: 0.3 }}
      >
        Create account
      </motion.div>
    </div>
  )
}

function AddSongs() {
  return (
    <motion.ul
      className="space-y-4 md:space-y-6"
      initial="hidden"
      whileInView="show"
      viewport={once}
      transition={{ delayChildren: 0.1, staggerChildren: 0.16 }}
    >
      {songs.map((song, i) => (
        <motion.li
          key={song.title}
          className="flex items-center gap-5 bg-white p-3 text-canvas md:gap-7 md:p-4"
          variants={{ hidden: { x: '70vw', rotate: 14 }, show: { x: 0, rotate: 0 } }}
          transition={{ type: 'spring', stiffness: 70, damping: 15 }}
        >
          <img src={song.cover} alt="" className="size-16 object-cover lg:size-26" />
          <div>
            <p className="text-lg font-bold lg:text-2xl">{song.title}</p>
            <p className="text-sm text-canvas/70 md:text-base">{song.artist}</p>
          </div>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="3"
            className="mr-2 ml-auto size-7 shrink-0 stroke-brand lg:mr-5 lg:size-10"
          >
            <motion.path
              d="m5 13 4.5 4.5L19 7"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={once}
              transition={{ delay: 1 + i * 0.16, duration: 0.4 }}
            />
          </svg>
        </motion.li>
      ))}
    </motion.ul>
  )
}

function TrackEarnings() {
  return (
    <div className="flex h-[38svh] items-end gap-1.5 md:h-[62svh] md:gap-3">
      {months.map((height, i) => (
        <motion.div
          key={height}
          className={`flex-1 origin-bottom ${i === months.length - 1 ? 'bg-brand' : 'bg-fg/15'}`}
          style={{ height: `${height}%` }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.3 + i * 0.07 }}
        />
      ))}
    </div>
  )
}
