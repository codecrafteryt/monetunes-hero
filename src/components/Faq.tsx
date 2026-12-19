import { faqs } from '../content'
import { SITE } from '../links'
import { Reveal } from './Reveal'

export function Faq() {
  return (
    <section className="border-t border-fg/10 py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-title font-extrabold">The questions artists ask first.</h2>
          <p className="mt-6 text-fg-secondary">
            More questions?{' '}
            <a href={`${SITE}/pricing`} className="font-semibold text-fg underline underline-offset-4">
              See pricing and more answers
            </a>
          </p>
        </Reveal>

        <div>
          {faqs.map((faq) => (
            // A shared name means opening one closes the others.
            <details key={faq.question} name="faq" className="faq group border-b border-fg/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold transition-colors hover:text-brand-light md:text-xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="relative size-4 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 bg-current" />
                  <span className="absolute inset-x-0 top-1/2 h-0.5 rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 leading-relaxed text-fg-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
