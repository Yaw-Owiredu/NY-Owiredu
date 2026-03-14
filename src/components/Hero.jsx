import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="container">
          <h1 className="hero-title">Welcome to Victory Life Centre</h1>
          <p className="hero-subtitle">
            A Place of Hope, Faith, and Transformation
          </p>
          <p className="hero-description">
            Join us as we grow together in faith, serve our community, and experience 
            the transforming power of God's love.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('services')}>
              Join Us Sunday
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('about')}>
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
