import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import dipItLow from '../assets/covers/dip-it-low.webp'
import losIlluminaty from '../assets/covers/los-illuminaty.webp'
import theDay from '../assets/covers/the-day.webp'
import { APP } from '../links'
import { Reveal } from './Reveal'

const songs = [
  { title: 'Los Illuminaty', cover: losIlluminaty },
  { title: 'Dip It Low', cover: dipItLow },
  { title: 'The Day', cover: theDay },
]
const months = [14, 22, 19, 34, 41, 38, 57, 70, 92]

const once = { once: true, amount: 0.6 } as const

export function Steps() {
  return (
    <section className="bg-fg py-24 text-canvas md:py-36">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="text-title font-extrabold">Three steps. No guesswork.</h2>
          <a href={`${APP}/signup`} className="btn btn-primary h-12 px-7">
            Try now for free
          </a>
        </Reveal>

        <ol className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-3 lg:gap-10">
          <Step number={1} title="Sign up" text="Create your account in under a minute.">
            <div className="w-full space-y-3">
              <div className="flex h-12 items-center border border-canvas/20 px-4">
                <motion.span
                  className="overflow-hidden border-r-2 border-brand whitespace-nowrap"
                  initial={{ width: 0 }}
                  whileInView={{ width: 'auto' }}
                  viewport={once}
                  transition={{ duration: 1.2, delay: 0.3, ease: 'linear' }}
                >
                  you@yourmusic.com
                </motion.span>
              </div>
              <motion.div
                className="grid h-12 place-items-center font-semibold text-white"
                initial={{ backgroundColor: '#c9c9c9' }}
                whileInView={{ backgroundColor: '#d81a37' }}
                viewport={once}
                transition={{ delay: 1.5, duration: 0.3 }}
              >
                Create account
              </motion.div>
            </div>
          </Step>

          <Step number={2} title="Add your songs" text="Import your tracks or add your works manually.">
            <ul className="w-full">
              {songs.map((song, i) => (
                <motion.li
                  key={song.title}
                  className="flex items-center gap-4 border-b border-canvas/10 py-2.5 last:border-0"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={once}
                  transition={{ delay: 0.3 + i * 0.25 }}
                >
                  <img src={song.cover} alt="" loading="lazy" className="size-11 object-cover" />
                  <span className="font-semibold">{song.title}</span>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="3" className="ml-auto size-5 stroke-brand">
                    <motion.path
                      d="m5 13 4.5 4.5L19 7"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={once}
                      transition={{ delay: 0.8 + i * 0.25, duration: 0.4 }}
                    />
                  </svg>
                </motion.li>
              ))}
            </ul>
          </Step>

          <Step number={3} title="Track earnings" text="Receive royalty statements as they come in.">
            <div className="flex h-full w-full items-end gap-2">
              {months.map((height, i) => (
                <motion.div
                  key={i}
                  className={`flex-1 origin-bottom ${i === months.length - 1 ? 'bg-brand' : 'bg-canvas/15'}`}
                  style={{ height: `${height}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={once}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.7 }}
                />
              ))}
            </div>
          </Step>
        </ol>
      </div>
    </section>
  )
}

type StepProps = { number: number; title: string; text: string; children: ReactNode }

function Step({ number, title, text, children }: StepProps) {
  return (
    <li>
      <div aria-hidden="true" className="flex h-64 items-center bg-white p-8">
        {children}
      </div>
      <h3 className="mt-6 flex gap-3 text-2xl font-extrabold tracking-tight">
        <span className="text-brand">{number}</span>
        {title}
      </h3>
      <p className="mt-2 text-canvas/70 lg:text-lg">{text}</p>
    </li>
  )
}
