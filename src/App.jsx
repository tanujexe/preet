import React, { useState, useEffect, useRef } from 'react'
import { 
  Star, 
  Check, 
  X, 
  Plus, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Clock, 
  Phone, 
  Menu, 
  ShieldCheck,
  Quote
} from 'lucide-react'

// Custom SVG Icons to bypass missing Lucide-React exports
const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const Facebook = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const Youtube = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

export default function App() {
  // ==========================================================================
  // 01 / REACT STATES & EFFECTS
  // ==========================================================================
  
  // Header scroll state
  const [scrolled, setScrolled] = useState(false)
  
  // Mobile menu state
  const [menuActive, setMenuActive] = useState(false)
  
  // Floating CTA scroll visibility
  const [showFloatingCta, setShowFloatingCta] = useState(false)
  
  // Testimonials Slider state
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isSliderHovered, setIsSliderHovered] = useState(false)
  
  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null)
  
  // Contact Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    membership: 'trial',
    message: ''
  })
  const [formErrors, setFormErrors] = useState({
    name: false,
    phone: false,
    email: false
  })
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formSuccess, setFormSuccess] = useState(false)

  // Testimonials data
  const testimonials = [
    {
      name: "Anjali Deshmukh",
      meta: "Member since 2024 • SP Ashram",
      quote: "Preet Fitness Club is by far the cleanest, most spacious gym in Gwalior. The trainers are highly approachable, and they focus on correct lifting techniques rather than just loading heavy weights. The crowd is extremely polite, making it comfortable for women too.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Kunal Chauhan",
      meta: "Member since 2023 • Vinay Nagar",
      quote: "The equipment here is world-class. It's rare to find biomechanically designed machines that minimize joint pressure, especially in Vinay Nagar. The annual plan is incredibly priced for the value and custom coaching you get.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Rohan Gupta",
      meta: "Member since 2025 • Gwalior Fort Area",
      quote: "Outstanding gym experience. From a warm welcome at the reception to highly detailed coaching by Rahul, the structure of Preet Fitness Club is top-notch. It has helped me stay consistent for a whole year, which I've never done before.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ]

  // Global scroll listener (header shrink & floating CTA badge)
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY
      setScrolled(scrollPos > 20)
      setShowFloatingCta(scrollPos > 400)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Trigger on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Mobile menu scroll lock
  useEffect(() => {
    if (menuActive) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuActive])

  // Intersection Observer for scroll-reveal classes
  useEffect(() => {
    const revealElements = document.querySelectorAll('.scroll-reveal')
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer.unobserve(entry.target)
        }
      })
    }
    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    })
    revealElements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Testimonials Auto Slide interval
  useEffect(() => {
    if (isSliderHovered) return
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isSliderHovered, testimonials.length])

  // ==========================================================================
  // 02 / COMPONENT ACTIONS
  // ==========================================================================
  
  // Slider slide control
  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % testimonials.length)
  }
  
  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // FAQ toggler
  const handleFaqToggle = (index) => {
    setOpenFaq(prev => prev === index ? null : index)
  }

  // Form input handler
  const handleInputChange = (e) => {
    const { id, value } = e.target
    const fieldName = id.replace('form-', '')
    setFormData(prev => ({ ...prev, [fieldName]: value }))
    // Remove error class on input
    if (formErrors[fieldName]) {
      setFormErrors(prev => ({ ...prev, [fieldName]: false }))
    }
  }

  // Form submission handler
  const handleFormSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    const errors = {
      name: formData.name.trim() === '',
      phone: !/^(?:\+91|0)?[6-9]\d{9}$/.test(formData.phone.replace(/[\s-]/g, '')),
      email: formData.email.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    }
    
    setFormErrors(errors)
    
    if (!errors.name && !errors.phone && !errors.email) {
      setFormSubmitting(true)
      
      // Simulate network request (1.5 seconds)
      setTimeout(() => {
        setFormSubmitting(false)
        setFormSuccess(true)
        setFormData({
          name: '',
          phone: '',
          email: '',
          membership: 'trial',
          message: ''
        })
        
        // Hide success banner after 8 seconds
        setTimeout(() => {
          setFormSuccess(false)
        }, 8000)
      }, 1500)
    }
  }

  return (
    <>
      {/* 00 / HEADER & NAVIGATION */}
      <header className={`main-header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="header-container">
          <a href="#" className="logo-group">
            <span className="logo-dot"></span>
            <span className="logo-text">PREET</span>
            <span className="logo-badge">FITNESS CLUB</span>
          </a>
          
          <nav className={`nav-menu ${menuActive ? 'active' : ''}`} id="nav-menu">
            <ul className="nav-list">
              <li><a href="#about" className="nav-link" onClick={() => setMenuActive(false)}>About</a></li>
              <li><a href="#why-us" className="nav-link" onClick={() => setMenuActive(false)}>Why Us</a></li>
              <li><a href="#services" className="nav-link" onClick={() => setMenuActive(false)}>Services</a></li>
              <li><a href="#pricing" className="nav-link" onClick={() => setMenuActive(false)}>Memberships</a></li>
              <li><a href="#trainers" className="nav-link" onClick={() => setMenuActive(false)}>Trainers</a></li>
              <li><a href="#transformations" className="nav-link" onClick={() => setMenuActive(false)}>Stories</a></li>
              <li><a href="#gallery" className="nav-link" onClick={() => setMenuActive(false)}>Gallery</a></li>
              <li><a href="#faq" className="nav-link" onClick={() => setMenuActive(false)}>FAQ</a></li>
              <li><a href="#contact" className="nav-link" onClick={() => setMenuActive(false)}>Contact</a></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-sm">Book Free Trial</a>
            <button 
              className={`menu-toggle ${menuActive ? 'active' : ''}`} 
              id="menu-toggle" 
              aria-label="Toggle Menu"
              onClick={() => setMenuActive(prev => !prev)}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        
        {/* 01 / HERO SECTION */}
        <section className="hero-section" id="hero">
          {/* Background glows */}
          <div className="bg-glow glow-top-right"></div>
          <div className="bg-glow glow-middle-left"></div>
          
          <div className="container hero-container">
            <div className="hero-grid">
              {/* Left Column: Premium Typographic Content */}
              <div className="hero-content scroll-reveal">
                <div className="hero-badge-wrapper">
                  <span className="hero-tag">
                    <span className="pulse-dot"></span>Now Open at S.P. Ashram, Gwalior
                  </span>
                </div>
                
                <h1 className="hero-title">
                  Define Your <span className="title-accent">Strength.</span><br />
                  <span className="text-gradient">Elevate Your Life.</span>
                </h1>
                
                <p className="hero-subtitle">
                  A premium, spacious wellness environment designed for those who demand excellence. Experience state-of-the-art equipment, elite personal coaching, and a supportive community.
                </p>
                
                <div className="hero-actions">
                  <a href="#pricing" className="btn btn-primary btn-shimmer">Join Club Now</a>
                  <a href="#contact" className="btn btn-secondary">Book Free Trial</a>
                </div>
                
                {/* Trust Indicators & Quick Statistics */}
                <div className="hero-trust-grid">
                  <div className="trust-card">
                    <div className="trust-rating">
                      <span className="rating-stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="icon-star" fill="#F59E0B" stroke="none" />
                        ))}
                      </span>
                      <span className="rating-number">4.9 / 5.0</span>
                    </div>
                    <p className="trust-label">Based on 35+ Google Reviews</p>
                  </div>
                  <div className="stat-divider"></div>
                  <div className="stat-item">
                    <span className="stat-number">5,000+</span>
                    <span className="stat-label">Sq. Ft. Space</span>
                  </div>
                  <div className="stat-divider"></div>
                  <div className="stat-item">
                    <span className="stat-number">10+</span>
                    <span className="stat-label">Certified Experts</span>
                  </div>
                </div>
              </div>
              
              {/* Right Column: Enhanced Framed Visual Composition */}
              <div className="hero-visual-column scroll-reveal">
                <div className="hero-image-composition">
                  <div className="hero-main-frame">
                    <img 
                      src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80" 
                      alt="Preet Fitness Club premium gym interior" 
                      className="hero-visual-img" 
                    />
                  </div>
                  
                  {/* Floating Card 1: Active Member Community */}
                  <div className="floating-hero-card card-members">
                    <div className="member-avatars">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" alt="Member profile" className="avatar" />
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" alt="Member profile" className="avatar" />
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80" alt="Member profile" className="avatar" />
                      <div className="avatar avatar-plus">+300</div>
                    </div>
                    <div className="floating-card-text">
                      <span className="floating-card-title">Active Members</span>
                      <span className="floating-card-sub">Thriving Community</span>
                    </div>
                  </div>
                  
                  {/* Floating Card 2: Quality/Certification Indicator */}
                  <div className="floating-hero-card card-quality">
                    <div className="quality-icon-box">
                      <ShieldCheck className="icon-shield" />
                    </div>
                    <div className="floating-card-text">
                      <span className="floating-card-title">100% Certified</span>
                      <span className="floating-card-sub">Science-backed training</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / ABOUT SECTION (Offset Asymmetry) */}
        <section className="about-section" id="about">
          <div className="container">
            <div className="section-label">[ 01 ] // THE CLUB</div>
            
            <div className="about-grid">
              <div className="about-text-column scroll-reveal">
                <h2 className="section-title">A modern sanctuary for physical transformation.</h2>
                <p className="section-lead">At Preet Fitness Club, we believe fitness is not a chore—it is an elevated lifestyle choice.</p>
                
                <div className="about-paragraphs">
                  <p>Founded on the principles of premium quality, personalized guidance, and authentic community, our facility in Gwalior offers a spacious environment away from the chaotic, overcrowded basements of traditional gyms.</p>
                  <p>We combine advanced biomechanical equipment with highly certified coaching to ensure every workout is efficient, safe, and results-driven. Whether you are building functional strength, athletic endurance, or seeking sustainable wellness, our mission is to empower your journey.</p>
                </div>
                
                <div className="about-signature">
                  <div className="signature-line"></div>
                  <div className="signature-details">
                    <span className="signature-name">Preet Singh</span>
                    <span className="signature-title">Founder, Preet Fitness Club</span>
                  </div>
                </div>
              </div>
              
              <div className="about-image-column scroll-reveal">
                <div className="image-frame offset-frame">
                  <img 
                    src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80" 
                    alt="Focus and dedication at Preet Fitness" 
                    className="about-main-img" 
                  />
                  
                  {/* Floating Badge for Experience */}
                  <div className="floating-about-badge">
                    <span className="badge-number">10+</span>
                    <span className="badge-label">Years of Elite Coaching</span>
                  </div>
                  
                  <div className="image-caption-card">
                    <span className="caption-icon">
                      <Quote className="icon-quote" />
                    </span>
                    <p className="caption-text">"The atmosphere here inspires focus from the moment you step in."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / WHY CHOOSE US (Refined Cards) */}
        <section className="why-us-section" id="why-us">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 02 ] // ADVANTAGES</div>
              <h2 className="section-title text-center">Crafted for superior results.</h2>
              <p className="section-subtitle text-center">We have eliminated the friction, clutter, and intimidation of traditional gym models to create an atmosphere where you can thrive.</p>
            </div>
            
            <div className="why-grid scroll-reveal">
              {/* Card 1 */}
              <div className="why-card">
                <div className="card-icon-wrapper">
                  <svg viewBox="0 0 24 24" className="card-icon"><path d="M20.57 14.86L22 13.43l-1.43-1.43-1.43 1.43-3.57-3.57 1.43-1.43-1.43-1.43-1.43 1.43-1.07-1.07 3.57-3.57 1.43 1.43 1.43-1.43-1.43-1.43-1.43 1.43L15.29 2l-1.43 1.43 1.43 1.43-1.43 1.43-3.57 3.57L9.22 8.79 7.79 7.36 6.36 8.79l1.43 1.43L6.72 11.3l-3.57-3.57 1.43-1.43L3.15 4.87 1.72 6.3l1.43 1.43L2 9.15l1.43 1.43 1.43-1.43 3.57 3.57-1.43 1.43 1.43 1.43 1.43-1.43 1.07 1.07-3.57 3.57-1.43-1.43-1.43 1.43 1.43 1.43 1.43-1.43L8.71 22l1.43-1.43-1.43-1.43 1.43-1.43 3.57-3.57 1.07 1.07 1.43-1.43-1.43-1.43-1.43 1.43z"/></svg>
                </div>
                <h3 className="card-headline">Biomechanical Equipment</h3>
                <p className="card-description">State-of-the-art strength and cardio systems selected specifically to reduce joint stress and maximize muscle recruitment.</p>
                <span className="card-index">01</span>
              </div>
              
              {/* Card 2 */}
              <div className="why-card">
                <div className="card-icon-wrapper">
                  <svg viewBox="0 0 24 24" className="card-icon"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>
                </div>
                <h3 className="card-headline">Elite Personal Coaching</h3>
                <p className="card-description">Highly qualified, certified professionals who design personalized, evidence-based programs tailored strictly to your physiology.</p>
                <span className="card-index">02</span>
              </div>
              
              {/* Card 3 */}
              <div className="why-card">
                <div className="card-icon-wrapper">
                  <svg viewBox="0 0 24 24" className="card-icon"><path d="M19.36 10.04L20.5 11.2l-8.5 8.5-8.5-8.5 1.14-1.16 7.36 7.36zM12 4.4L3.64 12.76l1.14 1.16L12 6.76l7.22 7.16 1.14-1.16z"/></svg>
                </div>
                <h3 className="card-headline">Spacious, Clean Facility</h3>
                <p className="card-description">Generous floor plan with premium air ventilation, meticulously sanitized lockers, and designated training zones for optimal flow.</p>
                <span className="card-index">03</span>
              </div>
              
              {/* Card 4 */}
              <div className="why-card">
                <div className="card-icon-wrapper">
                  <svg viewBox="0 0 24 24" className="card-icon"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                </div>
                <h3 className="card-headline">A Supportive Community</h3>
                <p className="card-description">An encouraging environment devoid of toxic competition. We celebrate every personal best, fostering an energetic family culture.</p>
                <span className="card-index">04</span>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / SERVICES SECTION (Asymmetrical Hierarchy) */}
        <section className="services-section" id="services">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 03 ] // SERVICES</div>
              <h2 className="section-title text-center">Tailored training pathways.</h2>
              <p className="section-subtitle text-center">No matter your objective, we provide highly structured, scientific pathways designed to deliver lasting results.</p>
            </div>
            
            <div className="services-grid scroll-reveal">
              {/* Featured Wide Card (Strength & Conditioning) */}
              <div className="service-card service-featured-wide">
                <div className="service-image-box">
                  <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80" alt="Strength and conditioning training" className="service-img" />
                </div>
                <div className="service-info">
                  <div className="service-badge-wrapper">
                    <span className="service-featured-badge">Core Specialty</span>
                  </div>
                  <h3 className="service-name">Strength & Conditioning</h3>
                  <p className="service-desc">Develop raw power, structural stability, and bone density utilizing specialized free weights, advanced pin-selected machines, and lifting racks. Guided by biomechanical science for optimal safety and joint preservation.</p>
                  <div className="service-meta-footer">
                    <span className="service-feature-tag">Power & Hypertrophy</span>
                    <a href="#contact" className="service-arrow-link">
                      <span>Learn more</span>
                      <ArrowRight className="icon-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Service Card 2: HIIT & Cardio */}
              <div className="service-card">
                <div className="service-image-box">
                  <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80" alt="Cardio & HIIT classes" className="service-img" />
                </div>
                <div className="service-info">
                  <h3 className="service-name">HIIT & Cardiovascular</h3>
                  <p className="service-desc">Boost metabolic rate, athletic conditioning, and heart health with premium treadmills, air bikes, rowing machines, and functional circuits.</p>
                  <div className="service-meta-footer">
                    <span className="service-feature-tag">Endurance & Fat Loss</span>
                  </div>
                </div>
              </div>
              
              {/* Featured Dark Accent Card (Elite 1-on-1 Personal Coaching) */}
              <div className="service-card service-featured-dark">
                <div className="service-image-box">
                  <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80" alt="Elite personal coaching session" className="service-img" />
                </div>
                <div className="service-info">
                  <div className="service-badge-wrapper">
                    <span className="service-featured-badge">Highly Recommended</span>
                  </div>
                  <h3 className="service-name">Elite 1-on-1 Coaching</h3>
                  <p className="service-desc">Receive undivided attention, biomechanical analysis, and rigorous accountability with a custom program focused precisely on your body type. Experience premium accelerated transformation.</p>
                  <div className="service-meta-footer">
                    <span className="service-feature-tag">100% Custom Roadmap</span>
                    <a href="#contact" className="service-arrow-link">
                      <span>Inquire Slots</span>
                      <ArrowRight className="icon-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Service Card 4: Yoga, Mobility & Recovery */}
              <div className="service-card">
                <div className="service-image-box">
                  <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80" alt="Yoga & flexibility session" className="service-img" />
                </div>
                <div className="service-info">
                  <h3 className="service-name">Yoga, Mobility & Recovery</h3>
                  <p className="service-desc">Restore posture, joint alignment, and range of motion while lowering stress levels. Essential for long-term athletic performance and injury prevention.</p>
                  <div className="service-meta-footer">
                    <span className="service-feature-tag">Restoration & Alignment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / MEMBERSHIP PLANS (Pricing Polish) */}
        <section className="pricing-section" id="pricing">
          <div className="bg-glow glow-pricing"></div>
          
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 04 ] // MEMBERSHIPS</div>
              <h2 className="section-title text-center">Invest in your health.</h2>
              <p className="section-subtitle text-center">Transparent pricing with no hidden enrollment fees. Select the plan that aligns with your long-term wellness vision.</p>
            </div>
            
            <div className="pricing-grid scroll-reveal">
              {/* Tier 1: Monthly */}
              <div className="pricing-card">
                <div className="pricing-header">
                  <span className="plan-tag">Flexible</span>
                  <h3 className="plan-name">Monthly Club Pass</h3>
                  <div className="plan-price">
                    <span className="currency">₹</span>
                    <span className="amount">1,500</span>
                    <span className="period">/ month</span>
                  </div>
                </div>
                <div className="pricing-divider"></div>
                <ul className="plan-features">
                  <li>
                    <Check className="icon-check" />
                    Full Gym Floor & Cardio Access
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Standard Locker Room Access
                  </li>
                  <li>
                    <Check className="icon-check" />
                    General Floor Trainer Guidance
                  </li>
                  <li className="disabled">
                    <X className="icon-cross" />
                    Personalized Diet & Nutrition Plan
                  </li>
                  <li className="disabled">
                    <X className="icon-cross" />
                    Free Monthly Body Composition Analysis
                  </li>
                </ul>
                <div className="pricing-footer">
                  <a href="#contact" className="btn btn-secondary btn-full">Select Monthly</a>
                </div>
              </div>
              
              {/* Tier 2: Annual (BEST VALUE) */}
              <div className="pricing-card highlighted">
                <div className="best-value-badge">Best Value Choice</div>
                <div className="pricing-header">
                  <span className="plan-tag">Elite Commitment</span>
                  <h3 className="plan-name">Annual Club Member</h3>
                  <div className="plan-price">
                    <span className="currency">₹</span>
                    <span className="amount">10,000</span>
                    <span className="period">/ year</span>
                  </div>
                  <p className="plan-savings">Save over ₹8,000 compared to Monthly</p>
                </div>
                <div className="pricing-divider"></div>
                <ul className="plan-features">
                  <li className="feature-highlight">
                    <Check className="icon-check" />
                    24/7 Priority Floor & Cardio Access
                  </li>
                  <li className="feature-highlight">
                    <Check className="icon-check" />
                    Premium Locker & Recovery Area Access
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Custom Workout Plan (Updated Monthly)
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Personalized Diet & Nutrition Consultation
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Bi-Weekly Body Composition Analysis
                  </li>
                  <li>
                    <Check className="icon-check" />
                    2 Free Guest Passes per Month
                  </li>
                </ul>
                <div className="pricing-footer">
                  <a href="#contact" className="btn btn-primary btn-full btn-shimmer">Become a Member</a>
                </div>
              </div>
              
              {/* Tier 3: Quarterly */}
              <div className="pricing-card">
                <div className="pricing-header">
                  <span className="plan-tag">Popular</span>
                  <h3 className="plan-name">Quarterly Club Pass</h3>
                  <div className="plan-price">
                    <span className="currency">₹</span>
                    <span className="amount">4,000</span>
                    <span className="period">/ 3 months</span>
                  </div>
                </div>
                <div className="pricing-divider"></div>
                <ul className="plan-features">
                  <li>
                    <Check className="icon-check" />
                    Full Gym Floor & Cardio Access
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Premium Locker Room Access
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Custom Workout Plan (1st Month Setup)
                  </li>
                  <li>
                    <Check className="icon-check" />
                    Monthly Diet Consultation Session
                  </li>
                  <li className="disabled">
                    <X className="icon-cross" />
                    Bi-Weekly Body Composition Analysis
                  </li>
                </ul>
                <div className="pricing-footer">
                  <a href="#contact" className="btn btn-secondary btn-full">Select Quarterly</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 / MEET THE TRAINERS (Editorial Aspect Ratios) */}
        <section className="trainers-section" id="trainers">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 05 ] // EXPERTISE</div>
              <h2 className="section-title text-center">Elite coaching faculty.</h2>
              <p className="section-subtitle text-center">Our coaches are not just fitness enthusiasts—they are certified professionals holding science-backed degrees in exercise, physical therapy, and nutrition.</p>
            </div>
            
            <div className="trainers-grid scroll-reveal">
              {/* Trainer 1 (Rahul Sharma) */}
              <div className="trainer-card">
                <div className="trainer-image-box">
                  <img src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80" alt="Trainer Rahul Sharma strength coach" className="trainer-img" />
                </div>
                <div className="trainer-info">
                  <span className="trainer-role">Head Strength Coach</span>
                  <h3 className="trainer-name">Rahul Sharma</h3>
                  <p className="trainer-bio">10+ years coaching elite athletes. Specializes in advanced hypertrophy, Olympic weightlifting, and structural posture correction.</p>
                  <div className="trainer-credentials">
                    <span className="badge-credential">B.Sc. Exercise Science</span>
                    <span className="badge-credential">CSCS Certified</span>
                  </div>
                </div>
              </div>
              
              {/* Trainer 2 (Priya Patel) */}
              <div className="trainer-card">
                <div className="trainer-image-box">
                  <img src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80" alt="Trainer Priya Patel transformation coach" className="trainer-img" />
                </div>
                <div className="trainer-info">
                  <span className="trainer-role">Transformation & Nutrition</span>
                  <h3 className="trainer-name">Priya Patel</h3>
                  <p className="trainer-bio">Dedicated to sustainable weight loss and metabolic recovery. Certified nutritionist helping clients build healthy, lifelong habits.</p>
                  <div className="trainer-credentials">
                    <span className="badge-credential">M.Sc. Sports Nutrition</span>
                    <span className="badge-credential">ACE Certified CPT</span>
                  </div>
                </div>
              </div>
              
              {/* Trainer 3 (Amit Singh) */}
              <div className="trainer-card">
                <div className="trainer-image-box">
                  <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80" alt="Trainer Amit Singh mobility therapist" className="trainer-img" />
                </div>
                <div className="trainer-info">
                  <span className="trainer-role">Mobility & Functional Specialist</span>
                  <h3 className="trainer-name">Amit Singh</h3>
                  <p className="trainer-bio">Former athlete specializing in injury rehabilitation, active stretching, joint preservation, and functional range conditioning.</p>
                  <div className="trainer-credentials">
                    <span className="badge-credential">Dip. Physical Therapy</span>
                    <span className="badge-credential">FMS Level 2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 / TRANSFORMATION STORIES */}
        <section className="transformations-section" id="transformations">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 06 ] // RESULTS</div>
              <h2 className="section-title text-center">Real stories. Real achievements.</h2>
              <p className="section-subtitle text-center">We celebrate sustainable fat loss and functional muscle gains achieved through commitment and scientifically backed training plans.</p>
            </div>
            
            <div className="transformations-grid scroll-reveal">
              {/* Story 1 */}
              <div className="story-card">
                <div className="story-metrics">
                  <div className="metric-box">
                    <span className="metric-value">-14 kg</span>
                    <span className="metric-label">Body Fat</span>
                  </div>
                  <div className="metric-divider"></div>
                  <div className="metric-box">
                    <span className="metric-value">16 Weeks</span>
                    <span className="metric-label">Duration</span>
                  </div>
                </div>
                <div className="story-body">
                  <p className="story-text">"As a business owner in Gwalior, finding time was tough. Preet Fitness designed a highly efficient 45-minute strength routine that fit perfectly into my mornings. The nutritional roadmap was easy to follow without starving myself."</p>
                  <div className="story-author">
                    <span className="author-name">Vikram Adesh</span>
                    <span className="author-info">Age 38 • Entrepreneur</span>
                  </div>
                </div>
              </div>
              
              {/* Story 2 */}
              <div className="story-card">
                <div className="story-metrics">
                  <div className="metric-box">
                    <span className="metric-value">+6 kg</span>
                    <span className="metric-label">Lean Muscle</span>
                  </div>
                  <div className="metric-divider"></div>
                  <div className="metric-box">
                    <span className="metric-value">24 Weeks</span>
                    <span className="metric-label">Duration</span>
                  </div>
                </div>
                <div className="story-body">
                  <p className="story-text">"I joined to rebuild my posture and strength after a shoulder injury. Under the trainers' precise structural coaching, I not only recovered fully but gained strength levels I didn't think were possible in my twenties."</p>
                  <div className="story-author">
                    <span className="author-name">Meera Saxena</span>
                    <span className="author-info">Age 27 • Software Engineer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 08 / GALLERY SECTION (Masonry Collage) */}
        <section className="gallery-section" id="gallery">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 07 ] // GALLERY</div>
              <h2 className="section-title text-center">Our premium training space.</h2>
              <p className="section-subtitle text-center">Get a glimpse of our state-of-the-art facility, elite equipment, and bright, spacious atmosphere.</p>
            </div>
            
            <div className="gallery-masonry scroll-reveal">
              {/* Column 1 */}
              <div className="masonry-col">
                <div className="gallery-item item-short">
                  <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80" alt="Preet Gym main floor" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Main Gym Floor</span>
                  </div>
                </div>
                <div className="gallery-item item-tall">
                  <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=1000" alt="Athletic training focus" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Lifting Racks</span>
                  </div>
                </div>
              </div>
              
              {/* Column 2 */}
              <div className="masonry-col">
                <div className="gallery-item item-tall">
                  <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=1000" alt="Premium free weights" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Premium Dumbbells</span>
                  </div>
                </div>
                <div className="gallery-item item-short">
                  <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80" alt="Stretching session" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Mobility Area</span>
                  </div>
                </div>
              </div>
              
              {/* Column 3 */}
              <div className="masonry-col">
                <div className="gallery-item item-short">
                  <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80" alt="Premium cardio station" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Cardio Zone</span>
                  </div>
                </div>
                <div className="gallery-item item-tall">
                  <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=1000" alt="Group class and community" className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">Vibrant Community Space</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09 / TESTIMONIALS SECTION (Slider & Progress Pagination) */}
        <section 
          className="testimonials-section" 
          id="testimonials"
          onMouseEnter={() => setIsSliderHovered(true)}
          onMouseLeave={() => setIsSliderHovered(false)}
        >
          <div className="container">
            <div className="section-label text-center">[ 08 ] // TESTIMONIALS</div>
            
            <div className="slider-wrapper scroll-reveal">
              {/* Giant quotation watermark */}
              <span className="decorative-quote">“</span>
              
              <div className="testimonials-slider" id="testimonials-slider">
                {testimonials.map((t, index) => (
                  <div key={index} className={`testimonial-slide ${currentSlide === index ? 'active' : ''}`}>
                    <div className="testimonial-avatar-box">
                      <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    </div>
                    <div className="testimonial-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="icon-star" fill="#F59E0B" stroke="none" />
                      ))}
                    </div>
                    <blockquote className="testimonial-quote">
                      "{t.quote}"
                    </blockquote>
                    <div className="testimonial-author">
                      <span className="author-name">{t.name}</span>
                      <span className="author-meta">{t.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Slider Controls */}
              <div className="slider-controls">
                <button className="slider-arrow prev" id="slider-prev" aria-label="Previous Slide" onClick={prevSlide}>
                  <ChevronLeft className="icon-arrow" />
                </button>
                
                {/* Progress bar pagination */}
                <div className="slider-progress-container">
                  <div 
                    className="slider-progress-bar" 
                    id="slider-progress-bar"
                    style={{
                      width: `${100 / testimonials.length}%`,
                      transform: `translateX(${currentSlide * 100}%)`
                    }}
                  ></div>
                </div>
                
                <button className="slider-arrow next" id="slider-next" aria-label="Next Slide" onClick={nextSlide}>
                  <ChevronRight className="icon-arrow" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 10 / FAQ SECTION (Accordion) */}
        <section className="faq-section" id="faq">
          <div className="container">
            <div className="section-header scroll-reveal">
              <div className="section-label">[ 09 ] // QUESTIONS</div>
              <h2 className="section-title text-center">Frequently asked questions.</h2>
              <p className="section-subtitle text-center">Have queries? We believe in transparency. If your question is not listed, feel free to reach out to us directly.</p>
            </div>
            
            <div className="faq-list scroll-reveal">
              {/* FAQ Item 1 */}
              <div className={`faq-item ${openFaq === 0 ? 'open' : ''}`}>
                <button className="faq-trigger" onClick={() => handleFaqToggle(0)}>
                  <span className="faq-question">What are the opening hours of Preet Fitness Club?</span>
                  <span className="faq-icon-wrapper">
                    <Plus className="icon-plus" />
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: openFaq === 0 ? '200px' : '0px' }}>
                  <div className="faq-answer">
                    <p>We operate from **6:30 AM to 7:00 PM, Monday through Friday**. We are closed on Saturdays and Sundays to allow our coaches and members to rest, recover, and spend quality time with their families, which is vital for long-term health and training sustainability.</p>
                  </div>
                </div>
              </div>
              
              {/* FAQ Item 2 */}
              <div className={`faq-item ${openFaq === 1 ? 'open' : ''}`}>
                <button className="faq-trigger" onClick={() => handleFaqToggle(1)}>
                  <span className="faq-question">Do you offer a free trial for new members?</span>
                  <span className="faq-icon-wrapper">
                    <Plus className="icon-plus" />
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: openFaq === 1 ? '200px' : '0px' }}>
                  <div className="faq-answer">
                    <p>Yes. We offer a **completely free, 1-day pass** for residents of Gwalior. This trial gives you full access to the gym floor, cardio zone, and locker facilities. You can also consult one of our floor trainers to get an introductory assessment. Please bring a valid ID card for registration.</p>
                  </div>
                </div>
              </div>
              
              {/* FAQ Item 3 */}
              <div className={`faq-item ${openFaq === 2 ? 'open' : ''}`}>
                <button className="faq-trigger" onClick={() => handleFaqToggle(2)}>
                  <span className="faq-question">Is personal coaching included in the memberships?</span>
                  <span className="faq-icon-wrapper">
                    <Plus className="icon-plus" />
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: openFaq === 2 ? '200px' : '0px' }}>
                  <div className="faq-answer">
                    <p>Our annual membership includes a personalized workout plan and a nutrition consult. General guidance from floor coaches is always free for all members. However, if you require **dedicated, 1-on-1 personal coaching** where a trainer guides every single repetition and designs daily protocols, we offer specialized personal training packages. You can inquire about trainer availability at the reception.</p>
                  </div>
                </div>
              </div>
              
              {/* FAQ Item 4 */}
              <div className={`faq-item ${openFaq === 3 ? 'open' : ''}`}>
                <button className="faq-trigger" onClick={() => handleFaqToggle(3)}>
                  <span className="faq-question">Are there separate facilities or slots for women?</span>
                  <span className="faq-icon-wrapper">
                    <Plus className="icon-plus" />
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: openFaq === 3 ? '200px' : '0px' }}>
                  <div className="faq-answer">
                    <p>Our club promotes a highly professional, respectful, and safe environment. We do not have separate timed slots because our space is designed to be fully inclusive and comfortable for everyone at all hours. Our trainers are certified to guide both men and women, and we maintain a strict code of conduct for all members to ensure absolute comfort and focus.</p>
                  </div>
                </div>
              </div>
              
              {/* FAQ Item 5 */}
              <div className={`faq-item ${openFaq === 4 ? 'open' : ''}`}>
                <button className="faq-trigger" onClick={() => handleFaqToggle(4)}>
                  <span className="faq-question">Where is the club located and is parking available?</span>
                  <span className="faq-icon-wrapper">
                    <Plus className="icon-plus" />
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: openFaq === 4 ? '200px' : '0px' }}>
                  <div className="faq-answer">
                    <p>We are located at **Sector 3, 126 Road, S.P. Ashram, Gwalior - 474012**, right near the well-known **Brahmakumari Ashram** in Vinay Nagar. The facility offers dedicated, secure parking spaces for two-wheelers and street parking for four-wheelers, monitored by security cameras.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11 / CONTACT SECTION & MAP */}
        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-layout">
              {/* Column 1: Booking & Inquiry Form (Floating Labels) */}
              <div className="contact-form-column scroll-reveal">
                <div className="section-label">[ 10 ] // CONNECT</div>
                <h2 className="section-title">Begin your journey today.</h2>
                <p className="section-lead">Book your free trial session or consult with our experts about our membership plans.</p>
                
                <form className={`booking-form ${formSubmitting ? 'submitting' : ''}`} id="booking-form" onSubmit={handleFormSubmit} noValidate>
                  <div className="form-row">
                    <div className={`form-group ${formErrors.name ? 'has-error' : ''}`}>
                      <input 
                        type="text" 
                        id="form-name" 
                        className="form-input" 
                        placeholder=" " 
                        value={formData.name}
                        onChange={handleInputChange}
                        required 
                      />
                      <label htmlFor="form-name" className="form-label">Full Name</label>
                      <span className="form-line"></span>
                      <span className="error-msg" id="error-name">Please enter your name</span>
                    </div>
                    <div className={`form-group ${formErrors.phone ? 'has-error' : ''}`}>
                      <input 
                        type="tel" 
                        id="form-phone" 
                        className="form-input" 
                        placeholder=" " 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                      />
                      <label htmlFor="form-phone" className="form-label">Phone Number</label>
                      <span className="form-line"></span>
                      <span className="error-msg" id="error-phone">Please enter a valid 10-digit number</span>
                    </div>
                  </div>
                  
                  <div className={`form-group ${formErrors.email ? 'has-error' : ''}`}>
                    <input 
                      type="email" 
                      id="form-email" 
                      className="form-input" 
                      placeholder=" " 
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                    <label htmlFor="form-email" className="form-label">Email Address (Optional)</label>
                    <span className="form-line"></span>
                    <span className="error-msg" id="error-email">Please enter a valid email address</span>
                  </div>
                  
                  <div className="form-group select-group">
                    <label htmlFor="form-membership" className="select-label">Select Plan of Interest</label>
                    <select 
                      id="form-membership" 
                      className="form-select"
                      value={formData.membership}
                      onChange={handleInputChange}
                    >
                      <option value="trial">Free 1-Day Trial Pass</option>
                      <option value="annual">Annual Club Membership (₹10,000/yr)</option>
                      <option value="quarterly">Quarterly Club Pass (₹4,000/3mo)</option>
                      <option value="monthly">Monthly Club Pass (₹1,500/mo)</option>
                    </select>
                  </div>
                  
                  <div className="form-group textarea-group">
                    <textarea 
                      id="form-message" 
                      className="form-textarea" 
                      placeholder="Your Goals or Questions (Optional)"
                      value={formData.message}
                      onChange={handleInputChange}
                    ></textarea>
                    <span className="form-line"></span>
                  </div>
                  
                  <button type="submit" className="btn btn-primary btn-full btn-shimmer" id="submit-btn" disabled={formSubmitting}>
                    <span className="btn-text">Submit Request</span>
                    <span className="btn-loader"></span>
                  </button>
                  
                  {/* Form Response Banner */}
                  <div className="form-response" id="form-response" style={{ display: formSuccess ? 'flex' : 'none' }}>
                    <div className="response-icon">
                      <Check className="icon-success" />
                    </div>
                    <div className="response-content">
                      <h4 className="response-title">Request Received!</h4>
                      <p className="response-text">Thank you. Our team will contact you within 3-4 working hours via phone or WhatsApp to finalize your booking.</p>
                    </div>
                  </div>
                </form>
              </div>
              
              {/* Column 2: Physical Details & Map */}
              <div className="contact-details-column scroll-reveal">
                <div className="details-card">
                  <h3 className="details-title">Club Location</h3>
                  
                  <div className="info-list">
                    {/* Address */}
                    <div className="info-item">
                      <div className="info-icon-box">
                        <MapPin className="info-icon" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">Physical Address</span>
                        <p className="info-value">Sector 3, 126 Road, S.P. Ashram, Gwalior - 474012 (Near Brahmakumari Ashram, Vinay Nagar), Madhya Pradesh, India</p>
                      </div>
                    </div>
                    
                    {/* Timings */}
                    <div className="info-item">
                      <div className="info-icon-box">
                        <Clock className="info-icon" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">Club Hours</span>
                        <p className="info-value">Mon – Fri: 6:30 AM – 7:00 PM<br />Saturday & Sunday: Closed (Recovery days)</p>
                      </div>
                    </div>
                    
                    {/* Phone */}
                    <div className="info-item">
                      <div className="info-icon-box">
                        <Phone className="info-icon" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">Direct Inquiries</span>
                        <p className="info-value"><a href="tel:+919876543210" className="contact-link">+91 98765 43210</a> (WhatsApp active)</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Embedded Map Container */}
                  <div className="map-wrapper map-blended">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.529272895697!2d78.15501031502476!3d26.22512218342881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c75050a731b3%3A0xc488b8e22b1ca42b!2sPreet%20Fitness%20Club!5e0!3m2!1sen!2sin!4v1719416500000!5m2!1sen!2sin" 
                      width="100%" 
                      height="280" 
                      style={{ border: 0 }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Preet Fitness Club Google Map Location"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
      </main>

      {/* 12 / FOOTER (Redesigned Premium Layout with Watermark) */}
      <footer className="main-footer">
        <div className="footer-watermark-container">
          <div className="footer-watermark-text">PREET</div>
        </div>
        
        <div className="container footer-content-container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <a href="#" className="logo-group">
                <span className="logo-dot"></span>
                <span className="logo-text">PREET</span>
              </a>
              <p className="footer-desc">An elite, spacious physical fitness sanctuary in SP Ashram, Gwalior. Guided by science, built on community.</p>
              <div className="footer-socials">
                {/* Instagram */}
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                  <Instagram className="social-icon" />
                </a>
                {/* Facebook */}
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                  <Facebook className="social-icon" />
                </a>
                {/* YouTube */}
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube">
                  <Youtube className="social-icon" />
                </a>
              </div>
            </div>
            
            <div className="footer-links-col">
              <h4 className="footer-title">Explore</h4>
              <ul className="footer-links">
                <li><a href="#about">Our Philosophy</a></li>
                <li><a href="#why-us">Key Advantages</a></li>
                <li><a href="#services">Training Services</a></li>
                <li><a href="#pricing">Membership Pricing</a></li>
                <li><a href="#gallery">Club Gallery</a></li>
              </ul>
            </div>
            
            <div className="footer-links-col">
              <h4 className="footer-title">Inquiries</h4>
              <ul className="footer-links">
                <li><a href="#trainers">Meet the Coaches</a></li>
                <li><a href="#transformations">Success Stories</a></li>
                <li><a href="#faq">Frequently Asked</a></li>
                <li><a href="#contact">Book Free Trial</a></li>
              </ul>
            </div>
            
            <div className="footer-hours-col">
              <h4 className="footer-title">Club Schedule</h4>
              <ul className="footer-schedule">
                <li><span>Monday:</span> <span>6:30 AM – 7:00 PM</span></li>
                <li><span>Tuesday:</span> <span>6:30 AM – 7:00 PM</span></li>
                <li><span>Wednesday:</span> <span>6:30 AM – 7:00 PM</span></li>
                <li><span>Thursday:</span> <span>6:30 AM – 7:00 PM</span></li>
                <li><span>Friday:</span> <span>6:30 AM – 7:00 PM</span></li>
                <li><span>Saturday & Sunday:</span> <span className="closed-label">Closed (Recovery)</span></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="copyright">&copy; 2026 Preet Fitness Club. All Rights Reserved. Crafted for elite performance.</p>
            <p className="design-credit">Designed in Gwalior</p>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Register Badge CTA */}
      <div className={`floating-cta ${showFloatingCta ? 'active' : ''}`} id="floating-cta">
        <a href="#contact" className="floating-cta-btn" aria-label="Book Free Trial">
          <ShieldCheck className="icon-floating" />
          <span className="floating-cta-text">Book Trial Pass</span>
        </a>
      </div>
    </>
  )
}
