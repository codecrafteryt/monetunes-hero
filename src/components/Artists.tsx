import { useRef, type CSSProperties } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'motion/react'
import { SITE } from '../links'
import { Reveal } from './Reveal'
import { Title } from './Words'

const portraits = import.meta.glob<string>('../assets/artists/*.webp', { eager: true, import: 'default' })
const logos = import.meta.glob<string>('../assets/labels/*.webp', { eager: true, import: 'default' })

const artists = [
  { file: 'la-grena', name: 'La Greña', genre: 'Latin' },
  { file: 'ki-alexis', name: 'Ki Alexis', genre: 'Gospel' },
  { file: 'beauz', name: 'BEAUZ', genre: 'Dance/Electronic' },
  { file: 'marie-love', name: 'Marie Love', genre: 'R&B/Soul' },
  { file: 'jaybexo', name: 'Jaybexo', genre: 'Rap/Hip-Hop' },
  { file: 'miynt', name: 'MIYNT', genre: 'Indie/Alternative' },
  { file: 'roberta-flack', name: 'Roberta Flack', genre: 'R&B/Soul' },
  { file: 'chrissy-meechan', name: 'Chrissy Meechan', genre: 'Dance/Electronic' },
  { file: 'whispersinyahead', name: 'Whispersinyahead', genre: 'Indie/Alternative' },
  { file: 'kevboii', name: 'Kevboii', genre: 'Dance/Electronic' },
  { file: 'this-new-light', name: 'This New Light', genre: 'Folk' },
  { file: 'auxibeatz', name: 'Auxibeatz', genre: 'Rap/Hip-Hop' },
]

const labels = Object.entries(logos).map(([path, src]) => ({
  src,
  name: path.split('/').pop()!.replace('.webp', ''),
}))

export function Artists() {
  return (
    <section className="overflow-hidden py-24 md:py-36">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <div>
          <Title>Powered by great artists.</Title>
          <p className="mt-5 text-fg-secondary lg:text-xl">
            Join thousands of talented artists already collecting their royalties worldwide.
          </p>
        </div>
        <a href={`${SITE}/case-studies`} className="btn btn-outline h-12 px-7">
          Read case studies
        </a>
      </div>

      <Carousel />

      <Reveal className="wrap mt-16 md:mt-24">
        <p className="text-lg text-fg-secondary">Our catalog is distributed by the world’s top labels</p>
        <ul className="mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
          {labels.map((label) => (
            <li key={label.name}>
              <img
                src={label.src}
                alt={label.name}
                loading="lazy"
                className="mx-auto h-24 object-contain opacity-60 brightness-0 invert transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

// Degrees per millisecond.
const CRUISE = -0.004

// The portraits stand in a circle and the visitor looks at them from inside it.
function Carousel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reducedMotion = useReducedMotion()
  const turn = useMotionValue(0)
  const speed = useRef(CRUISE)
  const dragging = useRef(false)

  useAnimationFrame((_, delta) => {
    if (!inView || dragging.current || reducedMotion) return
    speed.current += (CRUISE - speed.current) * (1 - Math.exp(-delta / 700))
    turn.set(turn.get() + speed.current * delta)
  })

  return (
    <motion.div
      ref={ref}
      className="carousel mt-10 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:mt-14"
      onPanStart={() => {
        dragging.current = true
      }}
      onPan={(_, info) => turn.set(turn.get() - info.delta.x * 0.06)}
      onPanEnd={(_, info) => {
        dragging.current = false
        speed.current = info.velocity.x * -0.00006
      }}
    >
      <div className="carousel-stage">
        <motion.ul style={{ rotateY: turn }} className="carousel-ring">
          {artists.map((artist, i) => (
            <li
              key={artist.file}
              style={{ '--angle': `${(i * 360) / artists.length}deg` } as CSSProperties}
              className="carousel-card group"
            >
              <img
                src={portraits[`../assets/artists/${artist.file}.webp`]}
                alt=""
                draggable={false}
                className="aspect-4/5 w-full bg-surface object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0"
              />
              <p className="mt-4 font-semibold md:text-xl">{artist.name}</p>
              <p className="text-sm text-fg-secondary md:text-base">{artist.genre}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  )
}
