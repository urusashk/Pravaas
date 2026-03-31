import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Home from './pages/Home'

function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Lenis scroll event example
    lenis.on('scroll', ({ scroll, limit, velocity, progress, direction }) => {
      // console.log({ scroll, limit, velocity, progress, direction })
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="App">
      <Home />
    </div>
  )
}

export default App
