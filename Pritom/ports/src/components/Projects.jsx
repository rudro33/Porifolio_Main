import { useEffect, useRef } from 'react'
import Movie from "../assets/Movie Project.png"
import Event from "../assets/Tech Project.png"
import Found from "../assets/Found Project .png"
import Wander from "../assets/WanderLuxe Project.png"
import gsap from 'gsap'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'WanderLuxe ',
    description: 'Developed a modern and fully responsive luxury travel website featuring destination listings, luxury resorts, flight information, FAQs, and booking sections. Implemented React Router for seamless page navigation, interactive UI components with DaisyUI, and a mobile-friendly design using Tailwind CSS to deliver an engaging user experience',
    tags: ['JavaScript', 'React', 'Tailwind CSS'],
    image: Wander,
    liveUrl: 'https://wanderluxe01.netlify.app/',
    githubUrl: 'https://github.com/rudro33/Travel-Zone',
    category: 'Travel & Tourism'
  },
  {
    title: 'Found Business ',
    description: 'Built a modern and responsive digital agency website using HTML5 and Tailwind CSS. Designed to showcase services, portfolio, pricing, client testimonials, and business information with a clean, user-friendly interface and optimized responsive design.',
    tags: ['React', 'Tailwind CSS'],
    image: Found,
    liveUrl: 'https://foundbuisness01.netlify.app/',
    githubUrl: 'https://github.com/rudro33/Found-Buisness',
    category: 'Business & Agency'
  },
  {
    title: 'Dramatic Movie',
    description: 'A premium, modern online movie library showcasing comprehensive details, reviews, trailers, and a custom interactive UI layout.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    image: Movie,
    liveUrl: 'https://glowing-croquembouche-2da162.netlify.app/',
    githubUrl: 'https://github.com/rudro33/Dramatics',
    category: 'Movie & Entertainment'
  },
  {
    title: 'Tech Event',
    description: 'An interactive events platform featuring conference timetables, performer directories, registration forms, and clean responsive grids.',
    tags: ['React', 'Tailwind CSS'],
    image: Event,
    liveUrl: 'https://rainbow-sopapillas-07b074.netlify.app/',
    githubUrl: 'https://github.com/rudro33/Event-Management',
    category: 'Event & Conference'
  },
  
  
]

export default function Projects() {
  const sectionRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for header
      gsap.fromTo('.proj-header-reveal',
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

      // Projects lists sliding in
      gsap.fromTo('.project-row',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.projects-rows-container',
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      )

      // Circle layout animation
      gsap.fromTo(circleRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: '.projects-rows-container',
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
      id="projects" 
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
          <span className="text-[10px] font-mono tracking-widest text-[#E55B4C] font-bold block mb-4 uppercase proj-header-reveal">
            05 / PORTFOLIO
          </span>
          <h2 className="text-5xl sm:text-6xl font-editorial font-bold tracking-tight text-[#0A0A0A] uppercase proj-header-reveal">
            SELECTED WORKS
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-xl font-sans font-light leading-relaxed proj-header-reveal">
            A showcase of my recent design and engineering work. Merging technical execution with layouts that respect visual hierarchy, space, and motion.
          </p>
        </div>

        {/* Rows container */}
        <div className="projects-rows-container relative border-t border-[#D1CFCA] bg-[#FAF9F5]">
          
          {/* Overlapping Coral Circle */}
          <div 
            ref={circleRef}
            className="grid-circle absolute left-[50%] top-[40%] hidden md:block"
            aria-hidden="true"
          />

          <div className="absolute -top-12 right-6 signature-overlay text-4xl select-none font-script opacity-80 text-[#E55B4C]">
            Visual Showcase
          </div>

          {/* Table-style projects row listing */}
          <div className="divide-y divide-[#D1CFCA] border-b border-[#D1CFCA]">
            {projects.map((project, index) => {
              const padIndex = String(index + 1).padStart(2, '0')
              return (
                <div 
                  key={project.title}
                  className="project-row grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center py-12 md:py-16 hover:bg-[#F3F2EE] transition-colors duration-500 px-4 md:px-8"
                >
                  
                  {/* Info panel (Span 6) */}
                  <div className="md:col-span-6 md:pr-12">
                    
                    <div className="flex items-center gap-3 text-xs font-mono text-gray-400 mb-4">
                      <span>{padIndex} /</span>
                      <span className="text-[#E55B4C] font-bold">{project.category}</span>
                    </div>

                    <h3 className="font-editorial font-bold text-3xl sm:text-4xl uppercase tracking-wide text-[#0A0A0A] mb-4">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-relaxed font-sans font-light mb-6 max-w-lg">
                      {project.description}
                    </p>

                    {/* Tech tag highlights */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 border border-[#D1CFCA] text-[10px] font-mono uppercase tracking-wider text-gray-500 bg-[#FAF9F5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-[#0A0A0A] hover:bg-[#E55B4C] text-[#FAF9F5] hover:text-[#FAF9F5] font-editorial font-bold text-xs uppercase tracking-widest transition-colors duration-300 flex items-center gap-2 border border-[#0A0A0A] hover:border-[#E55B4C]"
                      >
                        <FaExternalLinkAlt className="w-3 h-3" />
                        Live Demo
                      </a>
                      {project.githubUrl !== '#' && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF9F5] text-[#0A0A0A] font-editorial font-bold text-xs uppercase tracking-widest transition-colors duration-300 flex items-center gap-2"
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          View Code
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Screenshot frame panel (Span 6) */}
                  <div className="md:col-span-6 md:pl-12 flex justify-center md:justify-end">
                    <div className="w-full max-w-[420px] border border-[#0A0A0A] p-2 bg-[#FAF9F5]">
                      <div className="aspect-[16/10] overflow-hidden bg-[#FAF9F5] border border-[#D1CFCA] relative editorial-image-container">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover filter grayscale editorial-image"
                        />
                        <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-grain opacity-30" />
                      </div>
                    </div>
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
