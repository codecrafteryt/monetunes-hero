import type { CSSProperties } from 'react'
import { motion, type Variants } from 'motion/react'
import ascap from '../assets/diagram/ascap.png'
import gema from '../assets/diagram/gema.png'
import jasrac from '../assets/diagram/jasrac.png'
import prs from '../assets/diagram/prs.png'
import sacem from '../assets/diagram/sacem.png'
import mark from '../assets/monetunes-mark-white.png'

const WIDTH = 532
const HEIGHT = 336
const CX = WIDTH / 2
const CY = HEIGHT / 2
const TILE = 132
const NODE_RADIUS = 48

// side: -1 is left of the tile, 1 is right. row: -1 top, 0 middle, 1 bottom.
// size is optical, the logo files carry different amounts of padding.
// dur and delay are uneven on purpose so the six pulses never line up.
const societies = [
  { name: 'PRS for Music', logo: prs, size: 38, side: -1, row: -1, dur: 2.25, delay: 0 },
  { name: 'GEMA', logo: gema, size: 37, side: -1, row: 0, dur: 2.8, delay: 0.9 },
  { name: 'SACEM', logo: sacem, size: 50, side: -1, row: 1, dur: 1.95, delay: 1.6 },
  { name: 'ASCAP', logo: ascap, size: 56, side: 1, row: -1, dur: 2.6, delay: 0.4 },
  { name: 'JASRAC', logo: jasrac, size: 56, side: 1, row: 0, dur: 2.15, delay: 2.1 },
  { name: '200+', side: 1, row: 1, dur: 3.1, delay: 1.2 },
]

function place(side: number, row: number) {
  const node = { x: CX + side * 216, y: CY + row * 118 }
  const port = { x: CX + side * (TILE / 2 + 10), y: CY + row * 41.5 }
  // The rail starts 8px outside the circle and runs to the edge of the tile.
  const t = (NODE_RADIUS + 8) / Math.hypot(port.x - node.x, port.y - node.y)
  const x = node.x + (port.x - node.x) * t
  const y = node.y + (port.y - node.y) * t
  return { node, rail: `M${x.toFixed(1)} ${y.toFixed(1)}L${port.x} ${port.y}` }
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
}
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1 },
}
const draw: Variants = {
  hidden: { opacity: 0, pathLength: 0 },
  show: { opacity: 1, pathLength: 1 },
}
// The pulses wait until the rails they travel on have been drawn.
const loop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { delay: 1.2 } },
}

export function RoyaltyFlow({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      role="img"
      aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC and 200+ collection societies worldwide"
      className={className}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <defs>
        {/* userSpaceOnUse: the middle rails are flat lines, and a bounding-box gradient has no height to map onto. */}
        <linearGradient id="flow-rail" gradientUnits="userSpaceOnUse" x1={CX - 167} x2={CX + 167}>
          <stop stopColor="#f9f9f9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#f9f9f9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#f9f9f9" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient
          id="flow-pulse"
          gradientUnits="userSpaceOnUse"
          x1={CX - 167}
          x2={CX + 167}
          className="text-brand"
        >
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.3" stopColor="currentColor" />
          <stop offset="0.7" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.g variants={pop}>
        <rect x={CX - TILE / 2} y={CY - TILE / 2} width={TILE} height={TILE} rx="12" className="fill-brand" />
        <image href={mark} x={CX - 33} y={CY - 33} width="66" height="66" />
      </motion.g>

      {societies.map((society) => {
        const { node, rail } = place(society.side, society.row)
        const timing = { '--dur': `${society.dur}s`, '--delay': `${society.delay}s` } as CSSProperties

        return (
          <g key={society.name} style={timing}>
            <motion.g variants={pop}>
              <circle
                className="flow-node"
                cx={node.x}
                cy={node.y}
                r={NODE_RADIUS}
                fill="#f9f9f9"
                fillOpacity="0.04"
                stroke="rgb(249 249 249 / 0.18)"
              />
              {society.logo ? (
                <image
                  href={society.logo}
                  x={node.x - society.size / 2}
                  y={node.y - society.size / 2}
                  width={society.size}
                  height={society.size}
                />
              ) : (
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-brand text-[23px] font-bold tracking-[-0.5px] tabular-nums"
                >
                  {society.name}
                </text>
              )}
            </motion.g>

            <motion.path d={rail} variants={draw} stroke="url(#flow-rail)" strokeWidth="1.5" strokeLinecap="round" />

            <motion.g variants={loop}>
              <path
                d={rail}
                pathLength={100}
                className="flow-pulse"
                stroke="url(#flow-pulse)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                className="flow-ring stroke-brand"
                x={CX - TILE / 2}
                y={CY - TILE / 2}
                width={TILE}
                height={TILE}
                rx="12"
                strokeWidth="1.5"
              />
            </motion.g>
          </g>
        )
      })}
    </motion.svg>
  )
}
