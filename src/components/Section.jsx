import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/section.css'

gsap.registerPlugin(ScrollTrigger)

const Section = ({ id, title, subtitle, description, image, align = 'left', pinned = false }) => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const image = imageRef.current

    // Fade and slide animation for content
    gsap.fromTo(content, 
      { x: align === 'left' ? -100 : 100, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1.5, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "top 20%",
          scrub: false,
          toggleActions: "play none none reverse"
        }
      }
    )

    // Parallax and scale for image
    gsap.fromTo(image,
      { scale: 1.2, y: 100 },
      {
        scale: 1,
        y: -100,
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    )

    // Example of a pinned section effect if 'pinned' prop is true
    if (pinned) {
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 1,
        }
      })

      // Pinned section specific animations
      pinTl.to(image, { scale: 1.5, duration: 1 })
      pinTl.to(content, { scale: 0.8, opacity: 0.5, duration: 0.5 }, "-=0.5")
      pinTl.to(content, { scale: 1.1, opacity: 1, duration: 0.5 }, "+=0.5")
    }

  }, [align, pinned])

  return (
    <section className={`content-section ${align}`} ref={sectionRef} id={id}>
      <div className="container section-container">
        <div className="section-content" ref={contentRef}>
          <span className="section-subtitle">{subtitle}</span>
          <h2 className="section-title">{title}</h2>
          <div className="divider"></div>
          <p className="section-desc">{description}</p>
          <button className="btn-primary">Learn More</button>
        </div>
        <div className="section-image-wrapper">
          <div 
            className="section-image" 
            ref={imageRef} 
            style={{ backgroundImage: `url(${image})` }}
          ></div>
        </div>
      </div>
    </section>
  )
}

export default Section
