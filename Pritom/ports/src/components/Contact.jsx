import { useState, useEffect, useRef } from 'react'
import pr from "../assets/Pr.jpeg"
import gsap from 'gsap'
import { 
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, 
  FaGithub, FaLinkedinIn, FaInstagram, FaPaperPlane 
} from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.fromTo('.contact-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      )

      gsap.fromTo(circleRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 bg-[#FAF9F5] text-[#0A0A0A] bg-grain border-t border-[#D1CFCA] overflow-hidden"
    >
      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        <div className="absolute left-[25%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[75%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Coral circle overlapping grid lines */}
        <div 
          ref={circleRef}
          className="grid-circle absolute left-[50%] top-[40%] hidden md:block"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 items-start">
          
          {/* Left Column (Span 7) - Heading, details, and form */}
          <div className="md:col-span-7 md:pr-16">
            
            <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase contact-reveal">
              07 / CONNECT
            </span>
            <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase mb-10 contact-reveal">
              CONTACT US
            </h2>

            {/* Direct Information Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 pb-8 border-b border-[#D1CFCA] contact-reveal">
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                  <FaPhoneAlt className="text-[#E55B4C]" />
                  <span>PHONE / INQUIRY</span>
                </div>
                <p className="text-sm font-editorial font-bold uppercase tracking-wider text-[#0A0A0A]">
                  +8801710509596
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                  <FaEnvelope className="text-[#E55B4C]" />
                  <span>EMAIL ADDRESS</span>
                </div>
                <p className="text-sm font-editorial font-bold uppercase tracking-wider text-[#0A0A0A] lowercase break-all">
                  pritommajumder67@gmail.com
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                  <FaMapMarkerAlt className="text-[#E55B4C]" />
                  <span>LOCATION / WORK</span>
                </div>
                <p className="text-sm font-editorial font-bold uppercase tracking-wider text-[#0A0A0A]">
                  Shahrasti, Chandpur, BD
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                  <span>SOCIAL CHANNELS</span>
                </div>
                
                {/* Social icons row */}
                <div className="flex items-center gap-3 pt-1">
                  <a 
                    href="https://github.com/rudro33" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                    aria-label="GitHub"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/pritom-majumder-7b4008314" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://www.instagram.com/_itzrudro_/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full border border-[#D1CFCA] hover:border-[#E55B4C] flex items-center justify-center text-gray-500 hover:text-[#E55B4C] transition-colors"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Message form */}
            <form onSubmit={handleSubmit} className="space-y-6 contact-reveal">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-[10px] font-mono uppercase text-gray-400 font-bold">NAME / SENDER</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-[#FAF9F5] border border-[#D1CFCA] text-[#0A0A0A] text-sm focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-[10px] font-mono uppercase text-gray-400 font-bold">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-[#FAF9F5] border border-[#D1CFCA] text-[#0A0A0A] text-sm focus:outline-none focus:border-[#0A0A0A] transition-colors font-sans"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-[10px] font-mono uppercase text-gray-400 font-bold">MESSAGE DETAILS</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe your project, ideas, or questions..."
                  className="w-full px-4 py-3 bg-[#FAF9F5] border border-[#D1CFCA] text-[#0A0A0A] text-sm focus:outline-none focus:border-[#0A0A0A] transition-colors resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 text-xs font-editorial font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border ${
                  submitted
                    ? 'bg-emerald-600 border-emerald-600 text-[#FAF9F5] cursor-default'
                    : 'bg-[#0A0A0A] border-[#0A0A0A] text-[#FAF9F5] hover:bg-[#E55B4C] hover:border-[#E55B4C]'
                }`}
              >
                {submitted ? (
                  'MESSAGE TRANSMITTED'
                ) : (
                  <>
                    SEND MESSAGE
                    <FaPaperPlane className="w-3 h-3" />
                  </>
                )}
              </button>

            </form>

          </div>

          {/* Right Column (Span 5) - B&W Portrait / Creative Banner */}
          <div className="md:col-span-5 md:pl-16 border-t md:border-t-0 md:border-l border-[#D1CFCA] pt-12 md:pt-0 flex flex-col items-center md:items-end justify-center relative">
            
            {/* Overlay signature script text */}
            <div className="signature-overlay absolute top-[12%] right-[10%] select-none text-4xl text-[#E55B4C] font-script">
              Get in Touch
            </div>

            <div className="w-full max-w-[280px] md:max-w-[320px] contact-reveal">
              <div className="border border-[#0A0A0A] p-2 bg-[#FAF9F5]">
                <div className="aspect-[4/5] overflow-hidden bg-[#FAF9F5] border border-[#D1CFCA] relative editorial-image-container">
                  <img 
                    src={pr} 
                    alt="Pritom Majumder"
                    className="w-full h-full object-cover filter grayscale editorial-image"
                  />
                  <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-grain opacity-30" />
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-gray-500">
                <span>© 2026 PRITOM</span>
                <span>AVAILABILITY: OPEN TO OFFERS</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
