import { useState, useEffect, useRef } from 'react'
import { useActiveSection } from '../hooks'
import { MenuIcon, CloseIcon } from './Icons'
import Logo from "../assets/letter-p.png"
import Cv from "../assets/Pritom_Cv.pdf"
import gsap from 'gsap'

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()
  
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const menuItemsRef = useRef([])
  const resumeRef = useRef(null)
  const activeBackdropRef = useRef(null)

  // Scroll listener for background color change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle mobile scroll freeze
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Entrance animation on load
  useEffect(() => {
    const onLoaded = () => {
      const tl = gsap.timeline()
      
      tl.fromTo(headerRef.current, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
      )
      
      tl.fromTo(logoRef.current,
        { scale: 0.5, rotate: -45, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.7"
      )
      
      tl.fromTo(menuItemsRef.current.filter(Boolean),
        { y: -15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 },
        "-=0.5"
      )
      
      tl.fromTo(resumeRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" },
        "-=0.3"
      )
    }

    // Trigger if portfolio already loaded or listen to the event
    window.addEventListener('portfolio-loaded', onLoaded)
    return () => window.removeEventListener('portfolio-loaded', onLoaded)
  }, [])

  // Magnetic hover effect
  useEffect(() => {
    const elements = document.querySelectorAll('.magnetic-item')
    const matches = Array.from(elements)

    const mouseMoves = matches.map((element) => {
      const onMouseMove = (e) => {
        const rect = element.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        
        gsap.to(element, {
          x: x * 0.35,
          y: y * 0.35,
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out"
        })
      }

      const onMouseLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "elastic.out(1.2, 0.4)"
        })
      }

      element.addEventListener('mousemove', onMouseMove)
      element.addEventListener('mouseleave', onMouseLeave)

      return { element, onMouseMove, onMouseLeave }
    })

    return () => {
      mouseMoves.forEach(({ element, onMouseMove, onMouseLeave }) => {
        element.removeEventListener('mousemove', onMouseMove)
        element.removeEventListener('mouseleave', onMouseLeave)
      })
    }
  }, [])

  // Smooth slide backdrop to the active link
  useEffect(() => {
    const activeIndex = navLinks.findIndex(link => link.id === activeSection)
    if (activeIndex !== -1 && menuItemsRef.current[activeIndex]) {
      const activeLinkEl = menuItemsRef.current[activeIndex]
      const containerEl = activeLinkEl.parentElement
      
      if (activeBackdropRef.current && containerEl) {
        const linkRect = activeLinkEl.getBoundingClientRect()
        const containerRect = containerEl.getBoundingClientRect()
        
        const leftOffset = linkRect.left - containerRect.left
        const width = linkRect.width

        gsap.to(activeBackdropRef.current, {
          left: leftOffset,
          width: width,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out"
        })
      }
    } else if (activeBackdropRef.current) {
      gsap.to(activeBackdropRef.current, {
        opacity: 0,
        duration: 0.3
      })
    }
  }, [activeSection])

  const handleClick = (id) => {
    setMobileOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 opacity-0 ${
        scrolled
          ? 'bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#D1CFCA] py-3'
          : 'bg-[#FAF9F5] border-b border-[#D1CFCA] py-4'
      }`}
      role="banner"
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between" aria-label="Main navigation">
        
        {/* Left Branding */}
        <div ref={logoRef} className="opacity-0">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleClick('hero') }}
            className="flex items-center gap-3 font-editorial font-bold text-lg tracking-widest text-[#0A0A0A] hover:text-[#E55B4C] transition-colors"
          >
            <div className="w-7 h-7 rounded-full overflow-hidden border border-[#0A0A0A]">
              <img
                src={Logo}
                alt="P"
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <span className="hidden sm:inline font-bold">PRITOM MAJUMDER</span>
            <span className="inline sm:hidden font-bold">PRITOM</span>
          </a>
        </div>

        {/* Center Links */}
        <div className="hidden lg:flex items-center gap-1 py-1 px-3 border border-[#D1CFCA] rounded-full bg-[#FAF9F5]">
          <ul className="flex items-center" role="list">
            {navLinks.map((link, idx) => (
              <li key={link.id} className="flex items-center">
                {idx > 0 && <span className="text-[#C0BEB9] text-xs px-1 select-none">/</span>}
                <a
                  ref={el => menuItemsRef.current[idx] = el}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleClick(link.id) }}
                  className={`px-3 py-1 font-editorial font-bold text-xs uppercase tracking-wider transition-colors duration-350 ${
                    activeSection === link.id
                      ? 'text-[#E55B4C]'
                      : 'text-[#0A0A0A] hover:text-[#E55B4C]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Details (Metadata) / Resume Button */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="text-[10px] font-mono text-gray-500 tracking-wider">
            SHAHRASTI, CHANDPUR, BD
          </div>
          <a
            ref={resumeRef}
            href={Cv}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF9F5] text-[#0A0A0A] font-editorial font-bold text-xs uppercase tracking-widest transition-all duration-350 opacity-0"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            className="p-2 border border-[#0A0A0A] hover:bg-[#E55B4C] hover:text-white transition-colors text-[#0A0A0A]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] h-[calc(100vh-60px)] bg-[#FAF9F5] bg-grain border-t border-[#D1CFCA] z-40 transition-all duration-300 animate-window-open" role="dialog" aria-label="Mobile navigation">
          <div className="px-6 py-8 space-y-6 h-full flex flex-col">
            <ul className="flex flex-col border border-[#D1CFCA] divide-y divide-[#D1CFCA]" role="list">
              {navLinks.map((link) => (
                <li key={link.id} className="w-full">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => { e.preventDefault(); handleClick(link.id) }}
                    className={`block w-full py-4 text-center font-editorial font-bold uppercase tracking-widest transition-all duration-300 ${
                      activeSection === link.id
                        ? 'text-white bg-[#E55B4C]'
                        : 'text-[#0A0A0A] hover:text-[#E55B4C]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 border-t border-[#D1CFCA] flex flex-col gap-4">
              <div className="text-center text-[10px] font-mono text-gray-500 tracking-wider">
                SHAHRASTI, CHANDPUR, BD
              </div>
              <a
                href={Cv}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 text-center font-editorial font-bold uppercase tracking-widest text-[#FAF9F5] bg-[#0A0A0A] hover:bg-[#E55B4C] transition-all duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}