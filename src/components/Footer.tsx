import logo from '../assets/monetunes-logo.png'
import { APP, DEMO, SITE } from '../links'
import { Orbit } from './Orbit'
import { Reveal } from './Reveal'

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
      <div className="relative overflow-hidden py-24 md:py-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[-24vw] hidden -translate-y-1/2 lg:block"
        >
          <Orbit phase="done" className="w-[52vw]" />
        </div>
        <div className="wrap relative">
          <Reveal>
            <p className="max-w-[16ch] text-display font-extrabold">The modern alternative to publishing deals.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`${APP}/signup`} className="btn btn-primary h-14 px-8">
                Find my royalties
              </a>
              <a href={DEMO} className="btn btn-outline h-14 px-8">
                Book a demo
              </a>
            </div>
          </Reveal>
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
