import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { 
  SiJavascript, SiTailwindcss, SiDaisyui, SiWebflow 
} from 'react-icons/si'
import { FaHtml5, FaCss3Alt, FaReact } from 'react-icons/fa'
import { DiPhotoshop, DiIllustrator } from 'react-icons/di'

const skills = [
  { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', icon: FaReact, color: '#61DAFB' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'DaisyUI', icon: SiDaisyui, color: '#4D2DBB' },
  { name: 'Photoshop', icon: DiPhotoshop, color: '#31A8FF' },
  { name: 'Illustrator', icon: DiIllustrator, color: '#FF9A00' },
  { name: 'Webflow', icon: SiWebflow, color: '#4353FF' },
]

export default function Skills() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.skills-reveal',
        { y: 40, opacity: 0 },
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

      // Skills cards staggered scale-up
      gsap.fromTo('.skill-grid-cell',
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: '.skills-grid-container',
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      )

      // Circle marker animation
      gsap.fromTo(circleRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: '.skills-grid-container',
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="skills" 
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
        
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase skills-reveal">
            02 / SKILLSET
          </span>
          <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase skills-reveal">
            TECHNICAL EXPERTISE
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-xl font-sans font-light leading-relaxed skills-reveal">
            A structured layout of my primary tools, languages, and frameworks. Bridging clean frontend logic with visual design mastery.
          </p>
        </div>

        {/* Skills Grid - 3x3 layout on desktop, responsive on mobile */}
        <div className="skills-grid-container relative border border-[#D1CFCA] bg-[#FAF9F5]">
          
          {/* Overlapping Coral Circle on a grid junction */}
          <div 
            ref={circleRef}
            className="grid-circle absolute right-0 top-1/3 translate-x-1/2 -translate-y-1/2 hidden md:block"
            aria-hidden="true"
          />
          
          <div className="absolute -top-12 right-6 signature-overlay text-4xl select-none font-script opacity-80 text-[#E55B4C]">
            Creative Toolset
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 divide-y divide-x divide-[#D1CFCA]">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              const padIndex = String(index + 1).padStart(2, '0')
              return (
                <div 
                  key={skill.name}
                  className="skill-grid-cell group relative p-8 md:p-12 flex flex-col justify-between items-start aspect-square hover:bg-[#F3F2EE] transition-colors duration-500"
                >
                  {/* Top: cell index */}
                  <div className="w-full flex justify-between items-center text-[10px] font-mono text-gray-400">
                    <span>{padIndex} / SKILL</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold" style={{ color: skill.color }}>
                      ✦ ACTIVE
                    </span>
                  </div>

                  {/* Center: Brand Icon */}
                  <div className="my-auto flex flex-col items-start gap-4">
                    <div className="text-4xl text-gray-400 group-hover:text-[var(--hover-color)] transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6" style={{ '--hover-color': skill.color }}>
                      <Icon className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                  </div>

                  {/* Bottom: Skill Name */}
                  <div className="w-full flex justify-between items-end">
                    <h3 className="font-editorial font-bold text-lg sm:text-2xl uppercase tracking-wider text-[#0A0A0A] group-hover:text-[#E55B4C] transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      // TOOL
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
