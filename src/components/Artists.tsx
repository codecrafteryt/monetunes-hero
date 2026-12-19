import { SITE } from '../links'
import { Reveal } from './Reveal'

const portraits = import.meta.glob<string>('../assets/artists/*.webp', { eager: true, import: 'default' })
const logos = import.meta.glob<string>('../assets/labels/*.webp', { eager: true, import: 'default' })

const artists = [
  { file: 'la-grena', name: 'La Greña', genre: 'Latin' },
  { file: 'ki-alexis', name: 'Ki Alexis', genre: 'Gospel' },
  { file: 'beauz', name: 'BEAUZ', genre: 'Dance/Electronic' },
  { file: 'marie-love', name: 'Marie Love', genre: 'R&B/Soul' },
  { file: 'jaybexo', name: 'Jaybexo', genre: 'Rap/Hip-Hop' },
  { file: 'miynt', name: 'MIYNT', genre: 'Indie/Alternative' },
  { file: 'roberta-flack', name: 'Roberta Flack', genre: 'R&B/Soul' },
  { file: 'chrissy-meechan', name: 'Chrissy Meechan', genre: 'Dance/Electronic' },
  { file: 'whispersinyahead', name: 'Whispersinyahead', genre: 'Indie/Alternative' },
  { file: 'kevboii', name: 'Kevboii', genre: 'Dance/Electronic' },
  { file: 'this-new-light', name: 'This New Light', genre: 'Folk' },
  { file: 'auxibeatz', name: 'Auxibeatz', genre: 'Rap/Hip-Hop' },
]

const labels = Object.entries(logos).map(([path, src]) => ({
  src,
  name: path.split('/').pop()!.replace('.webp', ''),
}))

export function Artists() {
  return (
    <section className="overflow-hidden py-24 md:py-36">
      <Reveal className="wrap flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 className="text-title font-extrabold">Powered by great artists.</h2>
          <p className="mt-5 text-fg-secondary lg:text-xl">
            Join thousands of talented artists already collecting their royalties worldwide.
          </p>
        </div>
        <a href={`${SITE}/case-studies`} className="btn btn-outline h-12 px-7">
          Read case studies
        </a>
      </Reveal>

      <div className="mt-14 flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none md:mt-20">
        {/* Two copies back to back: the track slides by exactly one copy, then restarts unseen. */}
        {[false, true].map((isCopy) => (
          <ul key={String(isCopy)} aria-hidden={isCopy} className="flex items-start">
            {artists.map((artist, i) => (
              <li key={artist.file} className={`group mr-4 w-52 md:mr-6 md:w-72 ${i % 2 ? 'mt-12 md:mt-20' : ''}`}>
                <div className="aspect-4/5 overflow-hidden bg-surface">
                  <img
                    src={portraits[`../assets/artists/${artist.file}.webp`]}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <p className="mt-4 font-semibold md:text-lg">{artist.name}</p>
                <p className="text-sm text-fg-secondary">{artist.genre}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="wrap mt-24 md:mt-32">
        <p className="text-lg text-fg-secondary">Our catalog is distributed by the world’s top labels</p>
        <ul className="mt-8 grid grid-cols-3 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
          {labels.map((label) => (
            <li key={label.name}>
              <img
                src={label.src}
                alt={label.name}
                loading="lazy"
                className="mx-auto h-24 object-contain opacity-60 brightness-0 invert transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
