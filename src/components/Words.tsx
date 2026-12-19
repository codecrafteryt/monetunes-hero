import { motion, type Variants } from 'motion/react'

const lift: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

// Each word rises out of its own clip. The parent sets the "hidden" and "show" variants.
export function Words({ text, accent }: { text: string; accent?: string }) {
  return text.split(' ').map((word, i) => (
    // The padding leaves room for descenders inside the clip.
    <span key={i} className="mr-[0.22em] -mb-[0.16em] inline-block overflow-clip pb-[0.16em]">
      <motion.span variants={lift} className="inline-block">
        {word === `${accent}.` ? (
          <>
            <span className="text-brand">{accent}</span>.
          </>
        ) : (
          word
        )}
      </motion.span>{' '}
    </span>
  ))
}

export function Title({ children, className = '' }: { children: string; className?: string }) {
  return (
    <motion.h2
      className={`text-title font-extrabold ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ staggerChildren: 0.06 }}
    >
      <Words text={children} />
    </motion.h2>
  )
}
