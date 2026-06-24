import { useInView } from '../hooks'

const experienceData = [
  {
    company: 'Softvence Agency',
    position: 'Frontend Developer',
    period: 'April 2026 -- Present',
    description: 'Working on real-world projects, building responsive UI, and collaborating with a team to deliver high-quality digital experiences. Focused on clean code, performance optimization, and modern web design principles.',
  }
]

export default function Experience() {
  const [ref, isInView] = useInView()

  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface border-t border-border/30">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="text-center">
          <span className="text-accent font-mono text-sm tracking-wider uppercase">Experience</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-content tracking-tight text-balance">
            Professional Journey
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-accent/40 rounded-full" aria-hidden="true" />
        </div>

        <div className="mt-16 relative">
          <div className="flex flex-col gap-8">
            {experienceData.map((exp, idx) => (
              <div
                key={idx}
                className={`group relative p-8 md:p-10 rounded-3xl border border-border bg-surface-secondary dark:bg-surface-secondary shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + idx * 200}ms` }}
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-accent bg-accent-muted mb-4 border border-accent/20">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-content tracking-tight">{exp.position}</h3>
                    <p className="mt-2 text-lg font-medium text-accent">{exp.company}</p>
                    <p className="mt-4 text-base text-content-secondary leading-relaxed max-w-2xl">
                      {exp.description}
                    </p>
                  </div>
                  
                  <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-muted border border-accent/20 text-accent group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
