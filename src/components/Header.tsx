import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import logo from '../assets/monetunes-logo.png'
import { APP, DEMO, SITE } from '../links'

const nav = [
  { label: 'Pricing', href: `${SITE}/pricing` },
  { label: 'Partners', href: `${SITE}/partners` },
  { label: 'How it works', href: `${SITE}/how-it-works` },
  { label: 'Blog', href: `${SITE}/blog` },
]
const calculator = { label: 'Free Royalty Calculator', href: `${SITE}/free-royalty-calculator` }

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  let surface = 'border-transparent'
  if (open) surface = 'border-fg/12 bg-canvas'
  else if (scrolled) surface = 'border-fg/12 bg-canvas/95 backdrop-blur-sm'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${surface}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-6 whitespace-nowrap lg:gap-4 xl:gap-6">
        <a href={SITE} className="shrink-0">
          <img src={logo} alt="Monetunes" width="150" height="28" className="h-7 w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg xl:px-3"
            >
              {link.label}
            </a>
          ))}
          <a
            href={calculator.href}
            className="ml-1 rounded-sm border border-brand/20 bg-brand/5 px-2.5 py-1 text-sm font-semibold text-brand-light transition-colors hover:bg-brand/10"
          >
            {calculator.label}
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-3 lg:flex">
            <a href={DEMO} className="btn btn-primary h-9 px-3.5 text-[13px]">
              Book a demo
            </a>
            <div className="flex border-l border-fg/15 pl-2.5 text-[13px] text-fg-muted">
              <a href={`${APP}/login`} className="px-2.5 py-2 transition-colors hover:text-fg-secondary xl:px-3.5">
                Sign in
              </a>
              <a href={`${APP}/signup`} className="px-2.5 py-2 transition-colors hover:text-fg-secondary xl:px-3.5">
                Sign up
              </a>
            </div>
          </div>

          <a href={`${APP}/signup`} className="btn btn-outline h-9 px-3 text-sm lg:hidden">
            Sign up
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="relative size-9 lg:hidden"
          >
            <span
              className={`absolute inset-x-1.5 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[5px]'}`}
            />
            <span
              className={`absolute inset-x-1.5 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[5px]'}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-7xl flex-col overflow-y-auto px-6 pb-6"
            >
              {[...nav, calculator].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="border-b border-fg/8 py-3.5 font-medium text-fg-secondary"
                >
                  {link.label}
                </a>
              ))}
              <a href={DEMO} className="btn btn-primary mt-5 h-11 text-sm">
                Book a demo
              </a>
              <a href={`${APP}/login`} className="mt-4 text-center text-sm text-fg-muted">
                Sign in
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
