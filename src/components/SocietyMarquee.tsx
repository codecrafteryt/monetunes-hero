// Every logo in assets/societies shows up in the strip, named after its file.
const files = import.meta.glob<string>('../assets/societies/*.webp', { eager: true, import: 'default' })

const logos = Object.entries(files).map(([path, src]) => ({
  src,
  name: path.split('/').pop()!.replace('.webp', '').toUpperCase(),
}))

export function SocietyMarquee() {
  return (
    <div className="overflow-hidden mask-x-from-85%">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {/* Two copies back to back: the track slides by exactly one copy, then restarts unseen. */}
        {[false, true].map((isCopy) => (
          <ul key={String(isCopy)} aria-hidden={isCopy} className="flex items-center">
            {logos.map((logo) => (
              <li
                key={logo.name}
                className="flex h-14 w-[148px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
              >
                <img
                  src={logo.src}
                  alt={isCopy ? '' : logo.name}
                  decoding="async"
                  className="max-h-full max-w-full object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
