import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  
  const preloaderRef = useRef(null)
  const appContentRef = useRef(null)
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const progressLineRef = useRef(null)

  // Preloader Logic with Premium Animation
  useEffect(() => {
    const progressObj = { value: 0 }
    
    const tl = gsap.timeline({
      onComplete: () => {
        // Slide up preloader with premium easing
        gsap.to(preloaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: () => {
            setIsLoading(false)
            // Dispatch event to announce site is loaded, triggering child component entrance animations
            window.dispatchEvent(new Event('portfolio-loaded'))
          }
        })
        
        // Scale and fade-in the main application content
        gsap.fromTo(appContentRef.current, 
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.2 }
        )
      }
    })

    tl.to(progressObj, {
      value: 100,
      duration: 2.5,
      ease: "power1.inOut",
      onUpdate: () => {
        setProgress(Math.floor(progressObj.value))
      }
    })
  }, [])

  // Custom Cursor Following Logic (using quickTo for high performance)
  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

    // Hide default cursor in non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      cursor.style.display = 'none'
      dot.style.display = 'none'
      return
    }

    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 })
    gsap.set(dot, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 })

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" })
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" })

    const dxTo = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" })
    const dyTo = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" })

    const onMouseMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      dxTo(e.clientX)
      dyTo(e.clientY)
    }

    window.addEventListener("mousemove", onMouseMove)

    // Monitor hover states globally
    const onMouseOver = (e) => {
      const target = e.target
      if (!target) return
      
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.classList.contains('interactive') ||
        target.classList.contains('cursor-pointer')

      if (isInteractive) {
        document.body.classList.add('cursor-hover')
      } else {
        document.body.classList.remove('cursor-hover')
      }
    }

    window.addEventListener("mouseover", onMouseOver)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseover", onMouseOver)
    }
  }, [])

  // Scroll Progress Indicator (scrubbed ScrollTrigger animation)
  useEffect(() => {
    if (isLoading) return

    const trigger = gsap.to(progressLineRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      }
    })

    return () => {
      trigger.scrollTrigger?.kill()
      trigger.kill()
    }
  }, [isLoading])

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0A0A0A] bg-grain font-sans relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div ref={progressLineRef} className="scroll-progress" aria-hidden="true" />

      {/* Custom Liquid Cursor Elements */}
      <div ref={cursorRef} className="custom-cursor pointer-events-none fixed top-0 left-0 hidden md:block" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot pointer-events-none fixed top-0 left-0 hidden md:block" aria-hidden="true" />

      {/* Premium Loader Overlay */}
      {isLoading && (
        <div ref={preloaderRef} className="preloader fixed inset-0 z-[99999] bg-[#FAF9F5] flex flex-col items-center justify-center bg-grain">
          <div className="text-center">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-gray-500 mb-2 block">Pritom Majumder</span>
            <h1 className="text-5xl md:text-7xl font-editorial font-bold tracking-wider text-[#0A0A0A] uppercase mb-4">
              PORTFOLIO
            </h1>
            <div className="preloader-progress w-48 md:w-64 h-[2px] bg-gray-200 rounded-full overflow-hidden mx-auto">
              <div className="preloader-progress-bar h-full bg-[#E55B4C] transition-all duration-100 ease-out" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-sm font-mono text-gray-500 mt-4 block">{progress}%</span>
          </div>
        </div>
      )}

      {/* Main Content Wrap */}
      <div ref={appContentRef} className="relative z-10 w-full origin-top">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
