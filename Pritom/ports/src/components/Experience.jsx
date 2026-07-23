import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Experience() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.fromTo('.exp-reveal',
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

  return (
    <section 
      id="experience" 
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
          className="grid-circle absolute left-[50%] top-[30%] hidden md:block"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 items-start">
          
          {/* Left Column (Span 6) - Header */}
          <div className="md:col-span-6 md:pr-16">
            <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase exp-reveal">
              03 / PROGRESS
            </span>
            <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase mb-8 exp-reveal">
              WORK HISTORY
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-md font-sans font-light leading-relaxed exp-reveal">
              My professional milestones building responsive interfaces, optimizing code bases, and executing designs in corporate and agency roles.
            </p>
          </div>

          {/* Right Column (Span 6) - Career Details Grid */}
          <div className="md:col-span-6 md:pl-16 border-t md:border-t-0 md:border-l border-[#D1CFCA] pt-12 md:pt-0">
            <div className="space-y-12">
              
              {/* Experience Item */}
              <div className="exp-reveal">
                
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-4">
                  <h3 className="font-editorial font-bold text-3xl uppercase tracking-wide text-[#0A0A0A]">
                    SOFTVENCE (OMEGA)
                  </h3>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-widest border border-[#D1CFCA] px-3 py-1 bg-[#F3F2EE]">
                    SEP 2025 – APR 2026
                  </span>
                </div>

                <div className="text-xs font-mono text-[#E55B4C] uppercase tracking-wider mb-6 font-bold">
                  MERN Frontend Web Developer
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-sans font-light mb-6">
                  Spearheaded frontend application architectures utilizing the MERN stack. Designed responsive user interfaces, optimized webpack/vite compilation loads, and implemented dynamic scroll-triggered interactive modules to maximize user engagement.
                </p>

                {/* Achievements List */}
                <ul className="space-y-3 text-xs text-gray-500 font-mono">
                  <li>— Constructed reusable UI component systems using React and Tailwind CSS</li>
                  <li>— Integrated RESTful API payloads and validated state managers</li>
                  <li>— Refactored layouts resulting in optimized device rendering</li>
                  <li>— Cooperated with graphic design staff to adapt high-end vector layouts</li>
                </ul>

              </div>

            </div>

            {/* Signature Accent */}
            <div className="mt-12 text-right relative h-12">
              <span className="signature-overlay absolute right-0 top-0 text-3xl select-none font-script text-[#E55B4C]">
                Omega Team
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
