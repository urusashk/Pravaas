import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import '../styles/hero.css'

const Hero = () => {
  const heroRef = useRef(null)
  const title1Ref = useRef(null)
  const title2Ref = useRef(null)
  const descRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } })
    
    // Entrance animations for the hero section content
    tl.fromTo(title1Ref.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, delay: 0.5 })
    tl.fromTo(title2Ref.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5 }, "-=1.2")
    tl.fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 0.6, y: 0, duration: 1 }, "-=0.8")
    
    // Smooth background scale effect on load
    gsap.fromTo(".hero-bg", { scale: 1.2 }, { scale: 1, duration: 3, ease: "power2.out" })

  }, [])

  return (
    <section className="hero" ref={heroRef} id="home">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h2 ref={title1Ref} className="hero-subtitle">Discovery of</h2>
        <h1 ref={title2Ref} className="hero-title">Explore <span className="text-gold">Maharashtra</span></h1>
        <p ref={descRef} className="hero-description">Journey through the heart of India's cultural and natural heritage</p>
        <div className="scroll-indicator">
          <div className="indicator-line"></div>
          <span>SCROLL</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
