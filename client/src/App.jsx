import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SceneSlider from './components/SceneSlider'
import StorySection from './components/StorySection'
import CharacterCards from './components/CharacterCards'
import BattleSection from './components/BattleSection'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  return (
    <div className="bg-viking-950 text-viking-200 antialiased">
      <Navbar />
      <Hero />
      <SceneSlider />
      <StorySection />
      <CharacterCards />
      <BattleSection />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default App
