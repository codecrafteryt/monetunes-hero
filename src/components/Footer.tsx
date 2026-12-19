import { motion } from 'motion/react'
import logo from '../assets/monetunes-logo.png'
import { APP, DEMO, SITE } from '../links'
import { Globe } from './Globe'
import { Words } from './Words'

const columns = [
  { title: 'Company', links: { Team: '/team', Catalog: '/catalog', Pricing: '/pricing' } },
  {
    title: 'Product',
    links: {
      Partners: '/partners',
      'Partner with us': '/partner-with-us',
      Blog: '/blog',
      'Case studies': '/case-studies',
    },
  },
  {
    title: 'Legal',
    links: {
      'Cookies policy': '/cookies-policy',
      'Privacy policy': '/privacy-policy',
      'Terms of use': '/terms-of-use',
    },
  },
]

export function Footer() {
  return (
    <footer className="border-t border-fg/10">
      <div className="relative flex flex-col justify-center overflow-hidden pt-24 lg:min-h-svh lg:py-24">
        <div className="wrap relative z-10">
          <motion.p
            className="max-w-[13.5ch] text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[0.94] font-extrabold tracking-[-0.045em]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.07 }}
          >
            <Words text="The modern alternative to publishing deals." />
          </motion.p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`${APP}/signup`} className="btn btn-primary h-14 px-8">
              Find my royalties
            </a>
            <a href={DEMO} className="btn btn-outline h-14 px-8">
              Book a demo
            </a>
          </div>
        </div>
        <div className="my-6 grid place-items-center lg:absolute lg:inset-y-0 lg:right-[4vw] lg:my-0">
          <Globe phase="done" className="w-[92vw] max-w-lg lg:w-[40vw] lg:max-w-none" />
        </div>
      </div>

      <div className="wrap">
        <div className="grid grid-cols-2 gap-10 border-t border-fg/10 pt-12 text-sm md:grid-cols-5">
          <div className="col-span-2">
            <img src={logo} alt="Monetunes" width="150" height="28" loading="lazy" className="h-7 w-auto" />
            <a href="mailto:support@monetunes.com" className="mt-5 inline-block text-fg-secondary hover:text-fg">
              support@monetunes.com
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="font-semibold">{column.title}</p>
              <ul className="mt-4 space-y-3 text-fg-secondary">
                {Object.entries(column.links).map(([label, path]) => (
                  <li key={path}>
                    <a href={SITE + path} className="transition-colors hover:text-fg">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="py-10 text-sm text-fg-secondary">© 2026 Monetunes. All rights reserved.</p>
      </div>
    </footer>
  )
}
