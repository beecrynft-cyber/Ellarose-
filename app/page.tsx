"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

export default function EllaRosePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing Neural Network")
  const [navVisible, setNavVisible] = useState(true)
  const heroRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const capabilitiesRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const loadingSequence = [
      { text: "Initializing Neural Network", progress: 20, delay: 500 },
      { text: "Loading AI Personality Matrix", progress: 45, delay: 1000 },
      { text: "Calibrating Visual Processing", progress: 70, delay: 1500 },
      { text: "Activating Ella Rose", progress: 90, delay: 2000 },
      { text: "Ready for Interaction", progress: 100, delay: 2500 },
    ]

    loadingSequence.forEach(({ text, progress, delay }) => {
      setTimeout(() => {
        setLoadingText(text)
        setLoadingProgress(progress)
      }, delay)
    })

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoading) {
      let lastScrollY = window.scrollY
      let ticking = false

      const updateNavVisibility = () => {
        const scrollY = window.scrollY
        if (scrollY < 100) {
          setNavVisible(true)
        } else if (scrollY > lastScrollY) {
          setNavVisible(false)
        } else {
          setNavVisible(true)
        }
        lastScrollY = scrollY
        ticking = false
      }

      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(updateNavVisibility)
          ticking = true
        }
      }

      window.addEventListener("scroll", onScroll)
      return () => window.removeEventListener("scroll", onScroll)
    }
  }, [isLoading])

  useEffect(() => {
    if (!isLoading) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("animate-in")
            }
          })
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
      )

      const elements = document.querySelectorAll(".fade-in")
      elements.forEach((el) => observer.observe(el))

      return () => observer.disconnect()
    }
  }, [isLoading])

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
  }

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-bg"></div>
        <div className="loading-content">
          <div className="neural-loader">
            <div className="neural-core"></div>
            <div className="neural-ring ring-1"></div>
            <div className="neural-ring ring-2"></div>
            <div className="neural-ring ring-3"></div>
          </div>
          <div className="loading-text">{loadingText}</div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${loadingProgress}%` }}></div>
          </div>
          <div className="loading-percentage">{loadingProgress}%</div>
        </div>
        <div className="scan-overlay"></div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <nav className={`floating-nav ${navVisible ? "nav-visible" : "nav-hidden"}`}>
        <div className="nav-brand">ELLA ROSE</div>
        <div className="nav-links">
          <button onClick={() => scrollToSection(heroRef)} className="nav-link">
            Home
          </button>
          <button onClick={() => scrollToSection(aboutRef)} className="nav-link">
            About
          </button>
          <button onClick={() => scrollToSection(capabilitiesRef)} className="nav-link">
            Capabilities
          </button>
          <button onClick={() => scrollToSection(galleryRef)} className="nav-link">
            Gallery
          </button>
          <button onClick={() => scrollToSection(contactRef)} className="nav-link contact-btn">
            Contact
          </button>
        </div>
      </nav>

      <section ref={heroRef} className="hero-section fade-in">
        <div className="hero-container">
          <div className="hero-image-container">
            <div className="image-frame">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=800&q=80"
                alt="Ella Rose - Ultra Realistic AI Digital Creator"
                className="hero-image"
              />
              <div className="image-glow"></div>
            </div>

            <div className="floating-stat stat-1">
              <span className="stat-value">99.7%</span>
              <span className="stat-label">Realism</span>
            </div>
            <div className="floating-stat stat-2">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Available</span>
            </div>
            <div className="floating-stat stat-3">
              <span className="stat-value">∞</span>
              <span className="stat-label">Scalable</span>
            </div>
          </div>

          <div className="hero-content">
            <h1 className="hero-title">
              Meet <span className="gradient-text">Ella Rose</span>
            </h1>
            <p className="hero-subtitle">Ultra Realistic AI Digital Creator</p>
            <p className="hero-description">
              The future of digital influence. Creating authentic connections through lifestyle, fitness, fashion, and
              wellness content that feels genuinely human.
            </p>
            <button onClick={() => scrollToSection(contactRef)} className="cta-button">
              Start Your Campaign
              <div className="button-glow"></div>
            </button>
          </div>
        </div>
      </section>

      <section ref={aboutRef} className="about-section fade-in">
        <div className="section-container">
          <h2 className="section-title">The Future is Here</h2>
          <p className="section-description">
            Ella Rose represents the pinnacle of AI digital creation technology. With ultra-realistic appearance and
            human-like personality, she creates content that resonates authentically with audiences across all
            platforms.
          </p>
        </div>
      </section>

      <section ref={capabilitiesRef} className="capabilities-section fade-in">
        <div className="section-container">
          <h2 className="section-title">Core Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <div className="card-icon">👗</div>
              <h3>Fashion & Beauty</h3>
              <p>Trendsetting fashion content and beauty tutorials</p>
            </div>
            <div className="capability-card">
              <div className="card-icon">💪</div>
              <h3>Fitness & Wellness</h3>
              <p>Inspiring workout routines and wellness guidance</p>
            </div>
            <div className="capability-card">
              <div className="card-icon">✨</div>
              <h3>Lifestyle Content</h3>
              <p>Authentic daily experiences and storytelling</p>
            </div>
            <div className="capability-card">
              <div className="card-icon">🤝</div>
              <h3>Brand Partnerships</h3>
              <p>Seamless product integrations and collaborations</p>
            </div>
          </div>
        </div>
      </section>

      <section ref={galleryRef} className="gallery-section fade-in">
        <div className="section-container">
          <h2 className="section-title">Meet Ella Rose</h2>
          <p className="section-description">
            Experience the versatility and authenticity of our AI digital creator across different styles and scenarios.
          </p>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616c9c0e8e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Fashion Portrait"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Fashion</span>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Fitness"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Fitness</span>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Lifestyle"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Lifestyle</span>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Beauty"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Beauty</span>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Professional"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Professional</span>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600&q=80"
                alt="Ella Rose - Casual"
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <span className="gallery-label">Casual</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={contactRef} className="contact-section fade-in">
        <div className="section-container">
          <h2 className="section-title">Ready to Begin?</h2>
          <p className="section-description">
            Transform your digital presence with Ella Rose. Experience the future of AI-powered content creation.
          </p>
          <div className="contact-actions">
            <button className="primary-button">
              Get Started Today
              <div className="button-glow"></div>
            </button>
            <button className="secondary-button">Learn More</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2024 Ella Rose AI. The future of digital influence.</p>
      </footer>
    </div>
  )
}
