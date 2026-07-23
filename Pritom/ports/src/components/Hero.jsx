import { useEffect, useRef } from 'react'
import pr from "../assets/Pr.png"
import Cv from "../assets/Pritom_Cv.pdf"
import gsap from 'gsap'
import { FaGithub, FaLinkedinIn, FaInstagram, FaArrowDown } from 'react-icons/fa'

export default function Hero() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })

      // Animate gridlines (expand from 0 size)
      tl.fromTo('.hero-gridline-v',
        { scaleY: 0 },
        { scaleY: 1, duration: 1.2, ease: "power4.inOut", transformOrigin: "top center", stagger: 0.2 }
      )
      .fromTo('.hero-gridline-h',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power4.inOut", transformOrigin: "left center", stagger: 0.2 },
        "-=1.0"
      )

      // Animate text reveal
      tl.fromTo('.reveal-text',
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1, ease: "power4.out", stagger: 0.05 },
        "-=0.6"
      )

      // Signature overlay cursive text fade in
      tl.fromTo('.signature-fade',
        { scale: 0.7, opacity: 0, rotate: -20 },
        { scale: 1, opacity: 1, rotate: -8, duration: 1.2, ease: "back.out(1.5)" },
        "-=0.8"
      )

      // Coral red dot scale in
      tl.fromTo(circleRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.8)" },
        "-=0.8"
      )

      // Profile photo reveal (sliding up/scaling)
      tl.fromTo(imageRef.current,
        { scale: 1.15 },
        { scale: 1, duration: 1.4, ease: "power3.out" },
        "-=1.2"
      )
      tl.fromTo('.image-container-reveal',
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: "power4.inOut" },
        "-=1.4"
      )

      // Details fade-in
      tl.fromTo('.details-reveal',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 },
        "-=0.6"
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="hero" 
      ref={sectionRef}
      className="relative min-h-screen bg-[#FAF9F5] text-[#0A0A0A] bg-grain pt-24 md:pt-32 flex flex-col justify-between overflow-hidden"
    >
      {/* Editorial Grid Lines */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        {/* Vertical Lines */}
        <div className="hero-gridline-v absolute left-[25%] top-0 bottom-0 w-[1px] bg-[#D1CFCA] origin-top" />
        <div className="hero-gridline-v absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#D1CFCA] origin-top" />
        <div className="hero-gridline-v absolute left-[75%] top-0 bottom-0 w-[1px] bg-[#D1CFCA] origin-top" />
        
        {/* Horizontal Lines */}
        <div className="hero-gridline-h absolute top-[110px] left-0 right-0 h-[1px] bg-[#D1CFCA] origin-left" />
        <div className="hero-gridline-h absolute bottom-[90px] left-0 right-0 h-[1px] bg-[#D1CFCA] origin-left" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex-grow flex flex-col justify-center relative z-10 py-10 md:py-16">
        
        {/* Upper Metadata Tag Row */}
        <div className="flex justify-between items-center w-full mb-8 pb-3 border-b border-[#D1CFCA] md:border-none">
          <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold">
            EST. 2022 / PORTFOLIO
          </span>
          <span className="text-[10px] font-mono tracking-widest text-gray-500">
            SCROLL DOWN FOR WORK
          </span>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center relative">
          
          {/* Coral Circle Overlap on Grid Intersection (Middle vertical, top horizontal) */}
          <div 
            ref={circleRef}
            className="grid-circle absolute left-[50%] top-[40%] hidden md:block"
            aria-hidden="true"
          />

          {/* Left Column (Span 6) - Profile Info & Large Typography */}
          <div className="md:col-span-6 md:pr-12 relative">
            
            {/* Cursive overlay */}
            <div className="signature-overlay signature-fade absolute -top-12 left-10 md:left-24 text-shadow-sm">
              Creative
            </div>

            <div className="mb-4 text-[10px] font-mono tracking-[0.25em] text-gray-500 uppercase details-reveal">
              Frontend Developer & Graphic Designer
            </div>

            <div className="reveal-container mb-6">
              <h1 className="text-6xl sm:text-7xl lg:text-[80px] font-editorial font-bold leading-[0.95] uppercase tracking-tighter text-[#0A0A0A]">
                <span className="block overflow-hidden h-fit py-1">
                  <span className="reveal-text block">PRITOM</span>
                </span>
                <span className="block overflow-hidden h-fit py-1">
                  <span className="reveal-text block text-[#E55B4C]">MAJUMDER</span>
                </span>
              </h1>
            </div>

            <p className="text-sm md:text-base text-gray-600 max-w-md leading-relaxed font-sans font-light mb-8 details-reveal">
              I specialize in bridging the gap between design concepts and frontend technical architectures. Building high-performance, responsive web interfaces with premium animations and robust logic.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center details-reveal">
              <a 
                href="#projects"
                className="px-6 py-3 bg-[#0A0A0A] hover:bg-[#E55B4C] hover:text-[#FAF9F5] text-[#FAF9F5] font-editorial font-bold text-xs uppercase tracking-widest transition-colors duration-300 flex items-center gap-2 group border border-[#0A0A0A] hover:border-[#E55B4C]"
              >
                Explore Projects
                <FaArrowDown className="group-hover:translate-y-1 transition-transform" />
              </a>
              <a 
                href={Cv}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF9F5] text-[#0A0A0A] font-editorial font-bold text-xs uppercase tracking-widest transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>

            {/* Social connections */}
            <div className="flex items-center gap-4 mt-8 details-reveal">
              <a 
                href="https://github.com/rudro33" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/pritom-majumder-7b4008314" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/_itzrudro_/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column (Span 6) - B&W Editorial Profile Image Frame */}
          <div className="md:col-span-6 md:pl-12 flex justify-center md:justify-end">
            <div className="w-full max-w-[320px] md:max-w-[360px]">
              
              {/* Image Border Box */}
              <div className="image-container-reveal border border-[#0A0A0A] p-2 bg-[#FAF9F5] relative overflow-hidden" style={{ clipPath: 'inset(100% 0 0 0)' }}>
                
                {/* Secondary cursive font in B&W frame */}
                <div className="absolute bottom-4 right-4 signature-overlay text-3xl opacity-75 select-none font-script">
                  rudro
                </div>

                <div className="aspect-[4/5] overflow-hidden bg-[#FAF9F5] border border-[#D1CFCA] relative">
                  <img 
                    ref={imageRef}
                    src={pr} 
                    alt="Pritom Majumder"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 scale-110"
                  />
                  {/* Subtle paper canvas texture cover */}
                  <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-grain opacity-30" />
                </div>
              </div>

              {/* Grid Metadata Footer under Profile */}
              <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase details-reveal">
                <span>LOCATION: BANGLADESH</span>
                <span>CODE: MERN + GSAP</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Hero bottom metadata bar */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-4 border-t border-[#D1CFCA] flex justify-between items-center text-[10px] font-mono text-gray-500 tracking-wider">
        <span>© 2026 PRITOM MAJUMDER</span>
        <span>PHONE: +8801710509596</span>
        <span>EMAIL: PRITOMMAJUMDER67@GMAIL.COM</span>
      </div>

    </section>
  )
}
