import { useEffect, useRef } from 'react'
import pr from "../assets/Cover.jpeg"
import gsap from 'gsap'

export default function About() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // About text & image animations
      gsap.fromTo('.about-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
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
      id="about" 
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 bg-[#FAF9F5] text-[#0A0A0A] bg-grain border-t border-[#D1CFCA] overflow-hidden"
    >
      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
        <div className="absolute left-[25%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute left-[75%] top-0 bottom-0 w-[1px] bg-[#D1CFCA]" />
        <div className="absolute top-[180px] left-0 right-0 h-[1px] bg-[#D1CFCA]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Coral circle overlapping grid lines */}
        <div 
          ref={circleRef}
          className="grid-circle absolute left-[25%] top-[180px] hidden md:block"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 items-start">
          
          {/* Left Column (Span 6) - Heading and Bio */}
          <div className="md:col-span-6 md:pr-16">
            <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase about-reveal">
              01 / IDENTITY
            </span>
            <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase mb-8 about-reveal">
              ABOUT ME
            </h2>
            
            <div className="space-y-6 text-gray-700 font-sans font-light leading-relaxed text-sm sm:text-base">
              <p className="about-reveal text-lg font-normal text-[#0A0A0A]">
                Hello, I'm Pritom Majumder. I am a MERN Frontend Web Developer and Graphic Designer based in Bangladesh.
              </p>
              <p className="about-reveal">
                I bridge the technical execution of web applications with a keen eye for visual aesthetics. My approach to development centers around writing semantic, highly performant code while incorporating premium animations, typography, and crisp layout spacing.
              </p>
              <p className="about-reveal">
                Whether structuring complex React architectures or crafting high-end digital designs in Photoshop and Illustrator, I focus on delivering seamless, premium user experiences from concept to deployment.
              </p>
            </div>

            {/* Principles/Concepts bullets */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 about-reveal border-t border-[#D1CFCA] pt-8">
              <div>
                <h4 className="font-editorial font-bold text-sm tracking-widest text-[#0A0A0A] mb-2">DEVELOPMENT</h4>
                <ul className="text-xs text-gray-500 space-y-1.5 font-mono">
                  <li>— React & Redux Architect</li>
                  <li>— Tailwind CSS & Responsive Styling</li>
                  <li>— GSAP Fluid Animation Flow</li>
                  <li>— Clean Code Patterns</li>
                </ul>
              </div>
              <div>
                <h4 className="font-editorial font-bold text-sm tracking-widest text-[#0A0A0A] mb-2">DESIGN SENSE</h4>
                <ul className="text-xs text-gray-500 space-y-1.5 font-mono">
                  <li>— Brutalist & Minimalist Grids</li>
                  <li>— Dynamic Typography Hierarchy</li>
                  <li>— Photo Manipulation</li>
                  <li>— Brand Identity Creation</li>
                </ul>
              </div>
            </div>

          </div>

          {/* Right Column (Span 6) - B&W Portrait / Creative Banner */}
          <div className="md:col-span-6 md:pl-16 flex flex-col items-center md:items-end justify-center">
            <div className="w-full max-w-[300px] md:max-w-[340px] about-reveal">
              <div className="border border-[#0A0A0A] p-2 bg-[#FAF9F5]">
                <div className="aspect-[4/5] overflow-hidden bg-[#FAF9F5] border border-[#D1CFCA] relative editorial-image-container">
                  <img 
                    src={pr} 
                    alt="Pritom Profile Portrait"
                    className="w-full h-full object-cover filter grayscale editorial-image"
                  />
                  <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-grain opacity-30" />
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-gray-500">
                <span>FRONTEND + DESIGN</span>
                <span>CUMILLA POLYTECHNIC INSTITUTE</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
