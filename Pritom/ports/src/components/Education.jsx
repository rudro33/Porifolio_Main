import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Education() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.fromTo('.edu-reveal',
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
      id="education" 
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
          className="grid-circle absolute left-[25%] top-[50%] hidden md:block"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 items-start">
          
          {/* Left Column (Span 6) - Education */}
          <div className="md:col-span-6 md:pr-16">
            <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase edu-reveal">
              04 / ACADEMICS
            </span>
            <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase mb-10 edu-reveal">
              EDUCATION
            </h2>

            {/* CPI Details */}
            <div className="edu-reveal">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-4">
                <h3 className="font-editorial font-bold text-3xl uppercase tracking-wide text-[#0A0A0A]">
                  CUMILLA POLYTECHNIC INSTITUTE
                </h3>
              </div>
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">
                Diploma in Engineering
              </div>
              <div className="inline-block px-3 py-1 bg-[#FAF9F5] border border-[#0A0A0A] text-sm font-editorial font-bold uppercase tracking-wider text-[#E55B4C] mb-6">
                CGPA: 3.31 / 4.00
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-sans font-light">
                Developed a strong foundation in computer engineering principles, application flow design, programming logic, and computational systems. Engaged in technical design labs and campus coding clubs.
              </p>
            </div>
          </div>

          {/* Right Column (Span 6) - Certifications */}
          <div className="md:col-span-6 md:pl-16 border-t md:border-t-0 md:border-l border-[#D1CFCA] pt-12 md:pt-0">
            <span className="text-[10px] font-mono tracking-widest text-gray-500 font-bold block mb-4 uppercase edu-reveal">
              05 / CREDENTIALS
            </span>
            <h2 className="text-4xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase mb-10 edu-reveal">
              CERTIFICATIONS
            </h2>

            {/* Certifications Table/Grid */}
            <div className="border border-[#D1CFCA] divide-y divide-[#D1CFCA] bg-[#FAF9F5] edu-reveal">
              
              {/* Cert 1 */}
              <div className="p-6 flex items-center justify-between gap-4 hover:bg-[#F3F2EE] transition-colors duration-300">
                <div>
                  <h4 className="font-editorial font-bold text-lg uppercase tracking-wide text-[#0A0A0A]">
                    National Skills Certificate
                  </h4>
                  <p className="text-[10px] font-mono text-gray-400 mt-1">ISSUED BY BTEB</p>
                </div>
                <span className="text-xs font-mono text-[#E55B4C] font-bold">✦ VERIFIED</span>
              </div>

              {/* Cert 2 */}
              <div className="p-6 flex items-center justify-between gap-4 hover:bg-[#F3F2EE] transition-colors duration-300">
                <div>
                  <h4 className="font-editorial font-bold text-lg uppercase tracking-wide text-[#0A0A0A]">
                    Full Stack Web Development with JavaScript (MERN)
                  </h4>
                  <p className="text-[10px] font-mono text-gray-400 mt-1">COMPREHENSIVE PROGRAM</p>
                </div>
                <span className="text-xs font-mono text-[#E55B4C] font-bold">✦ VERIFIED</span>
              </div>

              {/* Cert 3 */}
              <div className="p-6 flex items-center justify-between gap-4 hover:bg-[#F3F2EE] transition-colors duration-300">
                <div>
                  <h4 className="font-editorial font-bold text-lg uppercase tracking-wide text-[#0A0A0A]">
                    Networking Training Program
                  </h4>
                  <p className="text-[10px] font-mono text-gray-400 mt-1">TECHNICAL PROGRAM</p>
                </div>
                <span className="text-xs font-mono text-[#E55B4C] font-bold">✦ VERIFIED</span>
              </div>

            </div>

            {/* Cursive Overlay */}
            <div className="mt-8 text-right relative h-12">
              <span className="signature-overlay absolute right-0 top-0 text-3xl select-none font-script text-[#E55B4C]">
                Official Credentials
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
