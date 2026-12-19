import { MotionConfig } from 'motion/react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
      <Header />
      <main>
        <Hero />
      </main>
    </MotionConfig>
  )
}
