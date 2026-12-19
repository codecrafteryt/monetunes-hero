import { useRef, useState, type SubmitEvent } from 'react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { DEMO } from '../links'
import { RoyaltyFlow } from './RoyaltyFlow'
import { SocietyMarquee } from './SocietyMarquee'

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section className="mx-auto flex min-h-dvh max-w-7xl flex-col px-6">
      <div className="grid flex-1 items-center gap-12 pt-28 pb-12 md:grid-cols-2 md:gap-10 lg:pt-32 xl:gap-16">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.h1 variants={rise} className="text-display font-extrabold text-balance">
            Find royalties you’re <span className="text-brand">owed</span>.
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-6 max-w-[48ch] leading-relaxed text-fg-secondary md:mt-7 md:text-lg md:leading-7"
          >
            Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
            ownership.
          </motion.p>
          <motion.div variants={rise} className="mt-8 max-w-xl">
            <RoyaltySearch />
          </motion.div>
          <motion.div variants={rise} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-sm text-fg-secondary">Label, publisher or manager?</span>
            <a href={DEMO} className="btn btn-outline h-9 px-3.5 text-[13px]">
              Book a demo
            </a>
          </motion.div>
        </motion.div>

        <RoyaltyFlow className="mx-auto w-full max-w-md md:max-w-none" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="border-t border-fg/8 pt-7 pb-10 md:pb-16"
      >
        <p className="mb-4 text-[11px] font-medium tracking-[0.2em] text-fg-secondary uppercase">
          We reconcile across 200+ societies
        </p>
        <SocietyMarquee />
      </motion.div>
    </section>
  )
}

const notes = {
  empty: 'Enter an artist name or paste a Spotify link.',
  demo: 'This rebuild has no backend, so the scan stops here.',
}

function RoyaltySearch() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState<keyof typeof notes>()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!inputRef.current?.value.trim()) {
      inputRef.current?.focus()
      setNote('empty')
      return
    }
    setNote('demo')
  }

  return (
    <>
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
      >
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
            name="q"
            type="text"
            placeholder="Artist name or Spotify link"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            aria-invalid={note === 'empty'}
            aria-describedby="search-note"
            onChange={() => setNote(undefined)}
            className="h-12 w-full rounded-sm border border-fg/15 bg-surface pr-4 pl-11 transition-colors placeholder:text-fg-secondary focus:border-brand focus:outline-none aria-invalid:border-brand"
          />
        </label>
        <button type="submit" className="btn btn-primary h-12 px-7 text-sm">
          Find my royalties
        </button>
      </form>

      <div id="search-note" role="status">
        <AnimatePresence initial={false}>
          {note && (
            <motion.div
              key={note}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <p className="pt-3 text-sm text-fg-secondary">{notes[note]}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
