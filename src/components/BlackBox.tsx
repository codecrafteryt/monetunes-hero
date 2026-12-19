import { useEffect, useRef, type PointerEvent } from 'react'
import { motion, useMotionTemplate, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { APP, SITE } from '../links'
import { Title } from './Words'

const reasons = ['unmatched', 'writer unknown', 'no one to pay', 'unclaimed', 'missing credit', 'not registered']
const lines = Array.from({ length: 16 }, (_, i) =>
  [...reasons.slice(i % reasons.length), ...reasons.slice(0, i % reasons.length), ...reasons].join('   '),
)

export function BlackBox() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useSpring(80, { stiffness: 90, damping: 22 })
  const y = useSpring(30, { stiffness: 90, damping: 22 })
  const torch = useMotionTemplate`radial-gradient(circle clamp(9rem, 20vw, 19rem) at ${x}% ${y}%, black 30%, transparent)`

  // Without a mouse the light follows the scroll.
  useEffect(() => {
    if (matchMedia('(pointer: fine)').matches) return
    return scrollYProgress.on('change', (progress) => {
      x.set(20 + progress * 60)
      y.set(progress * 100)
    })
  }, [scrollYProgress, x, y])

  function moveTorch(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - box.left) / box.width) * 100)
    y.set(((event.clientY - box.top) / box.height) * 100)
  }

  return (
    <section ref={ref} onPointerMove={moveTorch} className="relative overflow-hidden bg-black py-28 md:py-48">
      <Field className="text-white/[0.07]" />
      <motion.div style={{ maskImage: torch }} className="absolute inset-0">
        <Field className="text-brand" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black via-black/85 to-transparent max-lg:bg-black/75 lg:via-45% lg:to-75%" />

      <div className="wrap relative">
        <div className="max-w-3xl">
          <Title>Billions in royalties never reach the artists who earned them.</Title>
          <LitText className="mt-10 text-2xl leading-snug font-semibold tracking-tight lg:text-[2rem]">
            Every year, billions in royalties go unclaimed, stuck in a black box because no one knows who to pay. Even
            registered with a PRO, most artists are missing money without a publishing deal.
          </LitText>
          <p className="mt-8 max-w-[60ch] leading-relaxed text-fg-secondary lg:text-lg">
            Monetunes recovers what’s yours across 200+ collection societies: performance, mechanical, and the royalties
            that labels and distributors typically don’t collect.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`${APP}/signup`} className="btn btn-primary h-12 px-7">
              Claim your royalties
            </a>
            <a href={`${SITE}/how-it-works`} className="btn btn-outline h-12 px-7">
              How it works
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Comes out of the dark one word at a time as it moves up the screen.
function LitText({ children, className }: { children: string; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] })
  const words = children.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <LitWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 3) / (words.length + 3)]}>
          {word}
        </LitWord>
      ))}
    </p>
  )
}

function LitWord({ children, progress, range }: { children: string; progress: MotionValue<number>; range: number[] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

function Field({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden text-2xl leading-none font-bold whitespace-pre select-none md:text-4xl ${className}`}
    >
      {lines.map((line, i) => (
        <span key={i}>{line}</span>
      ))}
    </div>
  )
}
