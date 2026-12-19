import { useEffect, useRef, type CSSProperties } from 'react'
import { animate, motion, useReducedMotion, useSpring } from 'motion/react'
import ascap from '../assets/diagram/ascap.png'
import gema from '../assets/diagram/gema.png'
import jasrac from '../assets/diagram/jasrac.png'
import prs from '../assets/diagram/prs.png'
import sacem from '../assets/diagram/sacem.png'
import mark from '../assets/monetunes-mark-white.png'

// Every logo in assets/societies lands on the outer ring.
const outer = Object.values(import.meta.glob<string>('../assets/societies/*.webp', { eager: true, import: 'default' }))

// Radius and size are percentages of the scanner's width.
const rings = [
  { radius: 27, size: 12, offset: 15, logos: [prs, gema, sacem, ascap, jasrac, null] },
  { radius: 42, size: 10, offset: 0, logos: outer },
]

const arms = rings.flatMap(({ radius, size, offset, logos }) =>
  logos.map((logo, i) => ({ logo, radius, size, angle: offset + (i * 360) / logos.length })),
)

export type Phase = 'idle' | 'scanning' | 'done'

export function Orbit({ phase, className }: { phase: Phase; className?: string }) {
  const discRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 60, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 60, damping: 18 })

  // Changing a CSS duration makes a running animation jump. Easing playbackRate does not.
  useEffect(() => {
    const spins = discRef
      .current!.getAnimations({ subtree: true })
      .filter((a) => a instanceof CSSAnimation && a.animationName === 'spin')
    const controls = animate(spins[0]?.playbackRate ?? 1, phase === 'scanning' ? 8 : 1, {
      duration: 1.2,
      onUpdate: (rate) => spins.forEach((spin) => (spin.playbackRate = rate)),
    })
    return () => controls.stop()
  }, [phase])

  useEffect(() => {
    if (reducedMotion || !matchMedia('(pointer: fine)').matches) return
    const tilt = (event: PointerEvent) => {
      rotateX.set((0.5 - event.clientY / innerHeight) * 10)
      rotateY.set((event.clientX / innerWidth - 0.5) * 10)
    }
    window.addEventListener('pointermove', tilt)
    return () => window.removeEventListener('pointermove', tilt)
  }, [reducedMotion, rotateX, rotateY])

  return (
    <motion.div
      role="img"
      aria-label="Monetunes at the centre of a scanner, with collection societies such as PRS, GEMA, SACEM, ASCAP and JASRAC in orbit around it"
      data-phase={phase}
      className={`orbit @container aspect-square ${className}`}
      initial={{ opacity: 0, scale: 0.9, rotate: -25 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
    >
      <div ref={discRef} className="orbit-disc absolute inset-0 rounded-full">
        <div className="orbit-sweep absolute inset-0 rounded-full" />
        {arms.map((arm, i) => (
          <div
            key={i}
            className="orbit-arm"
            style={{ '--angle': arm.angle, '--radius': arm.radius, '--size': arm.size, '--i': i } as CSSProperties}
          >
            <span className="orbit-pulse" />
            <span className="orbit-chip">{arm.logo ? <img src={arm.logo} alt="" /> : <b>200+</b>}</span>
          </div>
        ))}
      </div>

      <div className="orbit-core absolute inset-0 m-auto grid size-[19%] place-items-center rounded-[16%] bg-brand">
        <img src={mark} alt="" className="w-1/2" />
      </div>
    </motion.div>
  )
}
