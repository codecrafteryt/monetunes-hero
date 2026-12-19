import { useEffect, useRef, useState } from 'react'
import { animate, motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react'
import mark from '../assets/monetunes-mark-white.png'
import { project } from '../globe/math'
import { createScene, type Scene } from '../globe/scene'
import { societies } from '../globe/societies'
import { SCAN_SECONDS, type Phase } from '../scan'

// Radians per millisecond.
const IDLE_SPEED = 0.00008
// Europe lights up first, then the Americas turn into view as the ring gets there.
const SCAN_SPEED = 0.00048

const TILT = 0.4
const FAR_AWAY = 9

type Props = { phase: Phase; className?: string }

export function Globe({ phase, className = '' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const logoRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [scene, setScene] = useState<Scene | null>()
  const inView = useInView(rootRef)
  const reducedMotion = useReducedMotion()

  // Read on every frame, so it lives outside React state.
  const view = useRef({
    formed: 0,
    morph: phase === 'done' ? 1 : 0,
    level: 1.1,
    lit: 0,
    spin: -0.45,
    speed: IDLE_SPEED,
  })
  const pointer = useRef({ x: FAR_AWAY, y: FAR_AWAY, targetX: FAR_AWAY, targetY: FAR_AWAY })
  const dragging = useRef(false)

  useEffect(() => {
    const controller = new AbortController()
    let created: Scene | null = null
    createScene(canvasRef.current!, controller.signal)
      .catch(() => null)
      .then((result) => {
        if (controller.signal.aborted) return
        created = result
        setScene(result)
      })
    return () => {
      controller.abort()
      created?.dispose()
    }
  }, [])

  useEffect(() => {
    if (scene !== undefined && inView) animate(view.current, { formed: 1 }, { duration: reducedMotion ? 0 : 2.4 })
  }, [scene, inView, reducedMotion])

  useEffect(() => {
    const seconds = (duration: number) => ({ duration: reducedMotion ? 0 : duration })
    if (phase === 'idle') animate(view.current, { morph: 0, lit: 0 }, seconds(1.6))
    if (phase === 'done') animate(view.current, { morph: 1 }, seconds(2.6))
    if (phase === 'scanning') {
      animate(view.current, { morph: 0, lit: 1 }, seconds(0.5))
      animate(view.current, { level: [1.1, -1.1] }, { duration: SCAN_SECONDS, ease: 'linear' })
    }
  }, [phase, reducedMotion])

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const follow = (event: PointerEvent) => {
      const box = canvasRef.current!.getBoundingClientRect()
      pointer.current.targetX = ((event.clientX - box.left) / box.width) * 2 - 1
      pointer.current.targetY = 1 - ((event.clientY - box.top) / box.height) * 2
    }
    window.addEventListener('pointermove', follow)
    return () => window.removeEventListener('pointermove', follow)
  }, [])

  useAnimationFrame((time, delta) => {
    if (scene === undefined || !inView) return
    const state = view.current
    const hand = pointer.current
    const canvas = canvasRef.current!

    const cruise = phase === 'scanning' ? SCAN_SPEED : IDLE_SPEED
    state.speed = reducedMotion ? 0 : state.speed + (cruise - state.speed) * (1 - Math.exp(-delta / 500))
    if (!dragging.current) state.spin += state.speed * delta

    // The first move jumps to the cursor, later ones ease towards it.
    const ease = hand.x === FAR_AWAY ? 1 : 1 - Math.exp(-delta / 90)
    hand.x += (hand.targetX - hand.x) * ease
    hand.y += (hand.targetY - hand.y) * ease
    const tilt = reducedMotion || hand.x === FAR_AWAY ? TILT : TILT - Math.max(-1, Math.min(1, hand.y)) * 0.12

    const pixelRatio = Math.min(devicePixelRatio, 2)
    const width = Math.round(canvas.clientWidth * pixelRatio)
    if (canvas.width !== width) canvas.width = canvas.height = width

    const { formed, morph, level, lit, spin } = state
    const radius = canvas.clientWidth / 3.2
    scene?.draw(
      {
        formed,
        morph,
        level,
        lit,
        spin,
        tilt,
        time: reducedMotion ? 2 : time / 1000,
        size: Math.max(1.7, radius * 0.0068) * pixelRatio,
      },
      [hand.x, hand.y],
    )

    societies.forEach(({ at }, i) => {
      const logo = logoRefs.current[i]
      if (!logo) return
      const { x, y, depth, scale } = project(at, spin, tilt)
      const opacity =
        Math.min(1, Math.max(0, depth * 4 + 0.2)) * Math.max(0, formed * 2 - 1) * Math.max(0, 1 - morph * 4)
      logo.style.opacity = String(opacity)
      logo.style.transform = `translate(-50%, -50%) translate(${x * radius * 1.06}px, ${-y * radius * 1.06}px) scale(${scale * 0.8})`
      logo.toggleAttribute('data-found', lit > 0.5 && at[1] > level)
    })
  })

  return (
    <motion.div
      ref={rootRef}
      role="img"
      aria-label={
        phase === 'done'
          ? 'The Monetunes mark, drawn by thousands of particles'
          : 'A globe with Monetunes at its core and collection societies such as PRS, GEMA, SACEM, ASCAP and JASRAC in their home countries'
      }
      data-phase={phase}
      className={`@container relative aspect-square cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
      onPanStart={() => {
        dragging.current = true
      }}
      onPan={(_, info) => {
        view.current.spin += info.delta.x / (rootRef.current!.clientWidth / 2)
      }}
      onPanEnd={(_, info) => {
        dragging.current = false
        view.current.speed = info.velocity.x / (rootRef.current!.clientWidth / 2) / 1000
      }}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute top-1/2 left-1/2 size-[160%] -translate-1/2" />
      {scene === null && (
        <div className="absolute inset-0 m-auto grid size-1/5 place-items-center bg-brand">
          <img src={mark} alt="" className="w-1/2" />
        </div>
      )}
      {societies.map(({ logo }, i) => (
        <span
          key={logo}
          ref={(element) => {
            logoRefs.current[i] = element
          }}
          className="society"
        >
          <img src={logo} alt="" draggable={false} />
        </span>
      ))}
    </motion.div>
  )
}
