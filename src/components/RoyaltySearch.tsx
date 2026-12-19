import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { SITE } from '../links'
import type { Phase } from './Orbit'

// Keep in step with --scan in index.css.
const SCAN_SECONDS = 4.5

type Props = { phase: Phase; onPhaseChange: (phase: Phase) => void }

export function RoyaltySearch({ phase, onPhaseChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [missing, setMissing] = useState(false)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (phase === 'scanning') return

    if (!query.trim()) {
      setMissing(true)
      inputRef.current?.focus()
      return
    }
    onPhaseChange('scanning')
  }

  return (
    <>
      <form role="search" onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row md:flex-col xl:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Artist name or Spotify link</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-secondary"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            readOnly={phase === 'scanning'}
            onChange={(event) => {
              setQuery(event.target.value)
              setMissing(false)
              onPhaseChange('idle')
            }}
            placeholder="Artist name or Spotify link"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            aria-invalid={missing}
            aria-describedby="scan-status"
            className="h-14 w-full rounded-sm border border-fg/15 bg-surface pr-4 pl-11 transition-colors placeholder:text-fg-secondary focus:border-brand focus:outline-none aria-invalid:border-brand"
          />
        </label>
        <button type="submit" className="btn btn-primary h-14 min-w-48 px-7">
          {phase === 'scanning' ? 'Scanning…' : 'Find my royalties'}
        </button>
      </form>

      {/* Fixed height, so nothing below moves when the message changes. */}
      <div id="scan-status" role="status" className="mt-4 min-h-10 text-sm text-fg-secondary">
        {missing && <p className="text-brand-light">Enter an artist name or paste a Spotify link.</p>}
        {!missing && phase === 'idle' && <p>The estimate is free.</p>}
        {phase === 'scanning' && <ScanProgress artist={query.trim()} onDone={() => onPhaseChange('done')} />}
        {phase === 'done' && (
          <p>
            That was a preview, with no real data behind it.{' '}
            <a href={`${SITE}/free-royalty-calculator`} className="font-semibold text-fg underline underline-offset-4">
              Run the real estimate
            </a>
          </p>
        )}
      </div>
    </>
  )
}

function ScanProgress({ artist, onDone }: { artist: string; onDone: () => void }) {
  const progress = useMotionValue(0)
  const count = useTransform(() => Math.round(progress.get() * 200))
  const finish = useRef(onDone)

  useEffect(() => {
    const controls = animate(progress, 1, {
      duration: SCAN_SECONDS,
      ease: 'linear',
      onComplete: () => finish.current(),
    })
    return () => controls.stop()
  }, [progress])

  return (
    <div>
      <div className="flex justify-between gap-4">
        <span className="truncate">Scanning societies for {artist}</span>
        {/* Hidden from screen readers, or every tick would be announced. */}
        <span aria-hidden="true" className="shrink-0 font-semibold text-fg tabular-nums">
          <motion.span>{count}</motion.span> / 200+
        </span>
      </div>
      <div className="mt-2.5 h-0.5 overflow-hidden rounded-full bg-fg/10">
        <motion.div className="h-full origin-left bg-brand" style={{ scaleX: progress }} />
      </div>
    </div>
  )
}
