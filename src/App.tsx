import { MotionConfig } from 'motion/react'
import { Artists } from './components/Artists'
import { BlackBox } from './components/BlackBox'
import { Culture } from './components/Culture'
import { Deal } from './components/Deal'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lineup } from './components/Lineup'
import { Steps } from './components/Steps'
import { Story } from './components/Story'

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
      <Header />
      <main>
        <Hero />
        <Lineup />
        <Story />
        <BlackBox />
        <Deal />
        <Artists />
        <Steps />
        <Culture />
        <Faq />
      </main>
      <Footer />
    </MotionConfig>
  )
}
